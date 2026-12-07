"""Local HTTP + WebSocket server for Hanuman Chalisa using faster-whisper."""

import asyncio
import json
import os
from pathlib import Path

import numpy as np
from aiohttp import WSMsgType, web
from faster_whisper import WhisperModel

BASE_DIR = Path(__file__).resolve().parent
PORT = int(os.environ.get("PORT", "8000"))
MODEL_SIZE = os.environ.get("WHISPER_MODEL", "small")
SAMPLE_RATE = 16000
WINDOW_SECONDS = 3.5
STEP_SECONDS = 0.9
ENERGY_THRESHOLD = 0.006

CHALISA_PROMPT = (
    "श्रीगुरु चरन सरोज रज, निज मनु मुकुरु सुधारि। "
    "जय हनुमान ज्ञान गुन सागर, जय कपीस तिहुँ लोक उजागर। "
    "राम दूत अतुलित बल धामा, अंजनि-पुत्र पवनसुत नामा। "
    "महाबीर बिक्रम बजरंगी, कुमति निवार सुमति के संगी।"
)

print(f"Loading faster-whisper model '{MODEL_SIZE}' (int8 on CPU)...")
whisper_model = WhisperModel(MODEL_SIZE, device="cpu", compute_type="int8")
print("Whisper model ready!")


def transcribe_pcm(audio_f32: np.ndarray) -> str:
    """Run fast Hindi transcription on a 16kHz float32 audio buffer."""
    segments, _ = whisper_model.transcribe(
        audio_f32,
        language="hi",
        initial_prompt=CHALISA_PROMPT,
        beam_size=1,
        best_of=1,
        condition_on_previous_text=False,
        vad_filter=False,
    )
    return " ".join(seg.text.strip() for seg in segments).strip()


async def handle_health(_request: web.Request) -> web.Response:
    return web.json_response({"status": "ok", "model": f"faster-whisper-{MODEL_SIZE}"})


async def handle_index(_request: web.Request) -> web.FileResponse:
    return web.FileResponse(BASE_DIR / "index.html")


async def handle_ws(request: web.Request) -> web.WebSocketResponse:
    ws = web.WebSocketResponse()
    await ws.prepare(request)

    max_samples = int(SAMPLE_RATE * WINDOW_SECONDS)
    step_samples = int(SAMPLE_RATE * STEP_SECONDS)
    audio_buffer = np.zeros(0, dtype=np.float32)
    samples_since_infer = 0
    inferring = False
    loop = asyncio.get_running_loop()

    async def run_inference(buf_copy: np.ndarray) -> None:
        nonlocal inferring
        try:
            text = await loop.run_in_executor(None, transcribe_pcm, buf_copy)
            if text and not ws.closed:
                await ws.send_str(json.dumps({"text": text}, ensure_ascii=False))
        except Exception as exc:
            if not ws.closed:
                await ws.send_str(json.dumps({"error": str(exc)}, ensure_ascii=False))
        finally:
            inferring = False

    async for msg in ws:
        if msg.type == WSMsgType.BINARY:
            pcm_i16 = np.frombuffer(msg.data, dtype=np.int16)
            if pcm_i16.size == 0:
                continue
            chunk_f32 = pcm_i16.astype(np.float32) / 32768.0
            audio_buffer = np.concatenate((audio_buffer, chunk_f32))
            if audio_buffer.size > max_samples:
                audio_buffer = audio_buffer[-max_samples:]
            samples_since_infer += chunk_f32.size

            if not inferring and samples_since_infer >= step_samples and audio_buffer.size >= SAMPLE_RATE:
                rms = float(np.sqrt(np.mean(np.square(audio_buffer[-step_samples:]))))
                if rms >= ENERGY_THRESHOLD:
                    inferring = True
                    samples_since_infer = 0
                    asyncio.create_task(run_inference(audio_buffer.copy()))
                else:
                    samples_since_infer = 0
        elif msg.type == WSMsgType.ERROR:
            break

    return ws


def create_app() -> web.Application:
    app = web.Application()
    app.router.add_get("/", handle_index)
    app.router.add_get("/api/health", handle_health)
    app.router.add_get("/ws", handle_ws)
    app.router.add_static("/", BASE_DIR, show_index=False)
    return app


if __name__ == "__main__":
    print(f"Server running at http://localhost:{PORT}")
    web.run_app(create_app(), host="0.0.0.0", port=PORT)
