const OPENING_DOHAS = [
  {
    hi: "श्रीगुरु चरन सरोज रज, निज मनु मुकुरु सुधारि ।\nबरनउँ रघुबर बिमल जसु, जो दायकु फल चारि ॥",
    en: "Shri Guru Charan Saroj Raj, Nij Manu Mukuru Sudhari |\nBaranaun Raghubar Bimal Jasu, Jo Dayaku Phal Chari ||"
  },
  {
    hi: "बुद्धिहीन तनु जानिके, सुमिरौं पवन-कुमार ।\nबल बुद्धि बिद्या देहु मोहिं, हरहु कलेस बिकार ॥",
    en: "Buddhiheen Tanu Janike, Sumiraun Pawan-Kumar |\nBal Buddhi Bidya Dehu Mohin, Harahu Kales Bikar ||"
  }
];

const CHAUPAIS = [
  {
    hi: "जय हनुमान ज्ञान गुन सागर ।\nजय कपीस तिहुँ लोक उजागर ॥",
    en: "Jai Hanuman Gyan Gun Sagar |\nJai Kapis Tihun Lok Ujagar ||"
  },
  {
    hi: "राम दूत अतुलित बल धामा ।\nअंजनि-पुत्र पवनसुत नामा ॥",
    en: "Ram Doot Atulit Bal Dhama |\nAnjani-Putra Pawansut Nama ||"
  },
  {
    hi: "महाबीर बिक्रम बजरंगी ।\nकुमति निवार सुमति के संगी ॥",
    en: "Mahabir Bikram Bajrangi |\nKumati Niwar Sumati Ke Sangi ||"
  },
  {
    hi: "कंचन बरन बिराज सुबेसा ।\nकानन कुण्डल कुंचित केसा ॥",
    en: "Kanchan Baran Biraj Subesa |\nKanan Kundal Kunchit Kesa ||"
  },
  {
    hi: "हाथ बज्र औ ध्वजा बिराजै ।\nकाँधे मूँज जनेऊ साजै ॥",
    en: "Hath Bajra Au Dhwaja Birajai |\nKandhe Moonj Janeu Sajai ||"
  },
  {
    hi: "संकर सुवन केसरीनंदन ।\nतेज प्रताप महा जग बन्दन ॥",
    en: "Sankar Suwan Kesarinandan |\nTej Pratap Maha Jag Bandan ||"
  },
  {
    hi: "बिद्यावान गुनी अति चातुर ।\nराम काज करिबे को आतुर ॥",
    en: "Bidyawan Guni Ati Chatur |\nRam Kaj Karibe Ko Atur ||"
  },
  {
    hi: "प्रभु चरित्र सुनिबे को रसिया ।\nराम लखन सीता मन बसिया ॥",
    en: "Prabhu Charitra Sunibe Ko Rasiya |\nRam Lakhan Sita Man Basiya ||"
  },
  {
    hi: "सूक्ष्म रूप धरि सियहिं दिखावा ।\nबिकट रूप धरि लंक जरावा ॥",
    en: "Sukshma Roop Dhari Siyahin Dikhawa |\nBikat Roop Dhari Lank Jarawa ||"
  },
  {
    hi: "भीम रूप धरि असुर सँहारे ।\nरामचन्द्र के काज सँवारे ॥",
    en: "Bhim Roop Dhari Asur Sanhare |\nRamchandra Ke Kaj Sanware ||"
  },
  {
    hi: "लाय सजीवन लखन जियाये ।\nश्रीरघुबीर हरषि उर लाये ॥",
    en: "Lay Sajiwan Lakhan Jiyaye |\nShri Raghubir Harashi Ur Laye ||"
  },
  {
    hi: "रघुपति कीन्ही बहुत बड़ाई ।\nतुम मम प्रिय भरतहि सम भाई ॥",
    en: "Raghupati Kinhi Bahut Badai |\nTum Mam Priya Bharatahi Sam Bhai ||"
  },
  {
    hi: "सहस बदन तुम्हरो जस गावैं ।\nअस कहि श्रीपति कण्ठ लगावैं ॥",
    en: "Sahas Badan Tumharo Jas Gawain |\nAs Kahi Shripati Kanth Lagawain ||"
  },
  {
    hi: "सनकादिक ब्रह्मादि मुनीसा ।\nनारद सारद सहित अहीसा ॥",
    en: "Sanakadik Brahmadi Munisa |\nNarad Sarad Sahit Ahisa ||"
  },
  {
    hi: "जम कुबेर दिगपाल जहाँ ते ।\nकबि कोबिद कहि सके कहाँ ते ॥",
    en: "Jam Kuber Digpal Jahan Te |\nKabi Kobid Kahi Sake Kahan Te ||"
  },
  {
    hi: "तुम उपकार सुग्रीवहिं कीन्हा ।\nराम मिलाय राज पद दीन्हा ॥",
    en: "Tum Upkar Sugrivahin Kinha |\nRam Milay Raj Pad Dinha ||"
  },
  {
    hi: "तुम्हरो मंत्र बिभीषन माना ।\nलंकेस्वर भए सब जग जाना ॥",
    en: "Tumharo Mantra Bibhishan Mana |\nLankeswar Bhaye Sab Jag Jana ||"
  },
  {
    hi: "जुग सहस्र जोजन पर भानू ।\nलील्यो ताहि मधुर फल जानू ॥",
    en: "Jug Sahasra Jojan Par Bhanu |\nLilyo Tahi Madhur Phal Janu ||"
  },
  {
    hi: "प्रभु मुद्रिका मेलि मुख माहीं ।\nजलधि लाँघि गये अचरज नाहीं ॥",
    en: "Prabhu Mudrika Meli Mukh Mahin |\nJaladhi Langhi Gaye Acharaj Nahin ||"
  },
  {
    hi: "दुर्गम काज जगत के जेते ।\nसुगम अनुग्रह तुम्हरे तेते ॥",
    en: "Durgam Kaj Jagat Ke Jete |\nSugam Anugraha Tumhare Tete ||"
  },
  {
    hi: "राम दुआरे तुम रखवारे ।\nहोत न आज्ञा बिनु पैसारे ॥",
    en: "Ram Duare Tum Rakhware |\nHot Na Agya Binu Paisare ||"
  },
  {
    hi: "सब सुख लहै तुम्हारी सरना ।\nतुम रच्छक काहू को डर ना ॥",
    en: "Sab Sukh Lahai Tumhari Sarana |\nTum Rachhak Kahu Ko Dar Na ||"
  },
  {
    hi: "आपन तेज सम्हारो आपै ।\nतीनों लोक हाँक तें काँपै ॥",
    en: "Aapan Tej Samharo Aapai |\nTeenon Lok Hank Ten Kanpai ||"
  },
  {
    hi: "भूत पिसाच निकट नहिं आवै ।\nमहाबीर जब नाम सुनावै ॥",
    en: "Bhoot Pisach Nikat Nahin Aawai |\nMahabir Jab Nam Sunawai ||"
  },
  {
    hi: "नासै रोग हरै सब पीरा ।\nजपत निरंतर हनुमत बीरा ॥",
    en: "Nasai Rog Harai Sab Pira |\nJapat Nirantar Hanumat Bira ||"
  },
  {
    hi: "संकट तें हनुमान छुड़ावै ।\nमन क्रम बचन ध्यान जो लावै ॥",
    en: "Sankat Ten Hanuman Chhudawai |\nMan Kram Bachan Dhyan Jo Lawai ||"
  },
  {
    hi: "सब पर राम तपस्वी राजा ।\nतिन के काज सकल तुम साजा ॥",
    en: "Sab Par Ram Tapaswi Raja |\nTin Ke Kaj Sakal Tum Saja ||"
  },
  {
    hi: "और मनोरथ जो कोई लावै ।\nसोइ अमित जीवन फल पावै ॥",
    en: "Aur Manorath Jo Koi Lawai |\nSoi Amit Jiwan Phal Pawai ||"
  },
  {
    hi: "चारों जुग परताप तुम्हारा ।\nहै परसिद्ध जगत उजियारा ॥",
    en: "Charon Jug Partap Tumhara |\nHai Parsiddh Jagat Ujiyara ||"
  },
  {
    hi: "साधु-सन्त के तुम रखवारे ।\nअसुर निकन्दन राम दुलारे ॥",
    en: "Sadhu-Sant Ke Tum Rakhware |\nAsur Nikandan Ram Dulare ||"
  },
  {
    hi: "अष्ट सिद्धि नौ निधि के दाता ।\nअस बर दीन जानकी माता ॥",
    en: "Asht Siddhi Nau Nidhi Ke Data |\nAs Bar Din Janaki Mata ||"
  },
  {
    hi: "राम रसायन तुम्हरे पासा ।\nसदा रहो रघुपति के दासा ॥",
    en: "Ram Rasayan Tumhare Pasa |\nSada Raho Raghupati Ke Dasa ||"
  },
  {
    hi: "तुम्हरे भजन राम को पावै ।\nजनम-जनम के दुख बिसरावै ॥",
    en: "Tumhare Bhajan Ram Ko Pawai |\nJanam-Janam Ke Dukh Bisrawai ||"
  },
  {
    hi: "अन्तकाल रघुबर पुर जाई ।\nजहाँ जन्म हरि-भक्त कहाई ॥",
    en: "Antakal Raghubar Pur Jai |\nJahan Janma Hari-Bhakt Kahai ||"
  },
  {
    hi: "और देवता चित्त न धरई ।\nहनुमत सेइ सर्ब सुख करई ॥",
    en: "Aur Devata Chitta Na Dharai |\nHanumat Sei Sarb Sukh Karai ||"
  },
  {
    hi: "संकट कटै मिटै सब पीरा ।\nजो सुमिरै हनुमत बलबीरा ॥",
    en: "Sankat Katai Mitai Sab Pira |\nJo Sumirai Hanumat Balbira ||"
  },
  {
    hi: "जै जै जै हनुमान गोसाईं ।\nकृपा करहु गुरुदेव की नाईं ॥",
    en: "Jai Jai Jai Hanuman Gosain |\nKripa Karahu Gurudev Ki Nain ||"
  },
  {
    hi: "जो सत बार पाठ कर कोई ।\nछूटहि बन्दि महा सुख होई ॥",
    en: "Jo Sat Bar Path Kar Koi |\nChhutahi Bandi Maha Sukh Hoi ||"
  },
  {
    hi: "जो यह पढ़ै हनुमान चालीसा ।\nहोय सिद्धि साखी गौरीसा ॥",
    en: "Jo Yah Padhai Hanuman Chalisa |\nHoy Siddhi Sakhi Gaurisa ||"
  },
  {
    hi: "तुलसीदास सदा हरि चेरा ।\nकीजै नाथ हृदय महँ डेरा ॥",
    en: "Tulsidas Sada Hari Chera |\nKijai Nath Hriday Mahan Dera ||"
  }
];

const CLOSING_DOHA = [
  {
    hi: "पवनतनय संकट हरन, मंगल मूरति रूप ।\nराम लखन सीता सहित, हृदय बसहु सुर भूप ॥",
    en: "Pawantanay Sankat Haran, Mangal Murati Roop |\nRam Lakhan Sita Sahit, Hriday Basahu Sur Bhoop ||"
  }
];

const DEVANAGARI_DIGITS = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];
const LINE_ENTRIES = [];
let currentLineIndex = 0;
let isMicSyncActive = false;

function normalizeHindi(text) {
  return text
    .toLowerCase()
    .replace(/[।॥,\-.'"!?()[\]{}:;]/g, " ")
    .replace(/ज्ञ/g, "ग्य")
    .replace(/क्ष/g, "छ")
    .replace(/ृ/g, "रि")
    .replace(/[ँंण]/g, "न")
    .replace(/[अआ]/g, "अ")
    .replace(/व/g, "ब")
    .replace(/[शष]/g, "स")
    .replace(/ड़/g, "ड")
    .replace(/ढ़/g, "ढ")
    .replace(/[िी]/g, "ि")
    .replace(/[ुू]/g, "ु")
    .replace(/[ेै]/g, "े")
    .replace(/[ोौ]/g, "ो")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeSpaceless(text) {
  return normalizeHindi(text).replace(/\s+/g, "");
}

function toDevanagariNumber(num) {
  return String(num)
    .split("")
    .map((digit) => DEVANAGARI_DIGITS[Number(digit)] || digit)
    .join("");
}

function setActiveLine(index, shouldScroll = true) {
  if (index < 0 || index >= LINE_ENTRIES.length) return;
  currentLineIndex = index;

  document.querySelectorAll(".verse-card.active").forEach((el) => el.classList.remove("active"));

  LINE_ENTRIES.forEach((entry, idx) => {
    entry.el.classList.toggle("line-active", idx === index);
    entry.el.classList.toggle("line-done", idx < index);
    if (idx === index) {
      entry.card.classList.add("active");
    }
  });

  if (shouldScroll) {
    LINE_ENTRIES[index].el.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

function createVerseCard(verse, label) {
  const card = document.createElement("article");
  card.className = "verse-card";
  card.tabIndex = 0;

  const badge = document.createElement("span");
  badge.className = "verse-num";
  badge.textContent = label;

  const content = document.createElement("div");
  content.className = "verse-content";

  const hiPara = document.createElement("p");
  hiPara.className = "verse-hi";

  const firstLineIndex = LINE_ENTRIES.length;
  const hiLines = verse.hi.split("\n");
  hiLines.forEach((lineText) => {
    const lineIndex = LINE_ENTRIES.length;
    const lineSpan = document.createElement("span");
    lineSpan.className = "verse-line";
    lineSpan.dataset.lineIndex = String(lineIndex);
    lineSpan.textContent = lineText;
    hiPara.appendChild(lineSpan);

    const norm = normalizeHindi(lineText);
    const enNorm = verse.en.split("\n")[hiLines.indexOf(lineText)] || "";
    LINE_ENTRIES.push({
      index: lineIndex,
      el: lineSpan,
      card,
      raw: lineText,
      norm,
      compact: norm.replace(/\s+/g, ""),
      enCompact: enNorm.toLowerCase().replace(/[^a-z]/g, ""),
      words: norm.split(" ").filter(Boolean)
    });
  });

  const enPara = document.createElement("p");
  enPara.className = "verse-translit";
  enPara.innerHTML = verse.en.replace(/\n/g, "<br>");

  content.appendChild(hiPara);
  content.appendChild(enPara);
  card.appendChild(badge);
  card.appendChild(content);

  const toggleActive = () => {
    if (isMicSyncActive) {
      setActiveLine(firstLineIndex, false);
      return;
    }
    const wasActive = card.classList.contains("active");
    document.querySelectorAll(".verse-card.active").forEach((el) => el.classList.remove("active"));
    if (!wasActive) {
      card.classList.add("active");
    }
  };

  card.addEventListener("click", toggleActive);
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleActive();
    }
  });

  return card;
}

function renderAllVerses() {
  const openingContainer = document.getElementById("openingDohaList");
  const chaupaiContainer = document.getElementById("chaupaiList");
  const closingContainer = document.getElementById("closingDohaList");

  OPENING_DOHAS.forEach((doha, idx) => {
    openingContainer.appendChild(createVerseCard(doha, toDevanagariNumber(idx + 1)));
  });

  CHAUPAIS.forEach((chaupai, idx) => {
    chaupaiContainer.appendChild(createVerseCard(chaupai, toDevanagariNumber(idx + 1)));
  });

  CLOSING_DOHA.forEach((doha) => {
    closingContainer.appendChild(createVerseCard(doha, "॥"));
  });
}

function setupControls() {
  const fontSteps = [
    { label: "छोटा", verse: "1.12rem", translit: "0.88rem" },
    { label: "मध्यम", verse: "1.32rem", translit: "0.98rem" },
    { label: "बड़ा", verse: "1.55rem", translit: "1.12rem" },
    { label: "अति बड़ा", verse: "1.8rem", translit: "1.25rem" }
  ];

  let fontIndex = Number(localStorage.getItem("hc_font_idx") ?? 1);
  if (fontIndex < 0 || fontIndex >= fontSteps.length) fontIndex = 1;

  const fontLabel = document.getElementById("fontLabel");
  const applyFont = () => {
    const step = fontSteps[fontIndex];
    document.documentElement.style.setProperty("--verse-size", step.verse);
    document.documentElement.style.setProperty("--translit-size", step.translit);
    fontLabel.textContent = step.label;
    localStorage.setItem("hc_font_idx", String(fontIndex));
  };
  applyFont();

  document.getElementById("fontDecrease").addEventListener("click", () => {
    if (fontIndex > 0) {
      fontIndex -= 1;
      applyFont();
    }
  });

  document.getElementById("fontIncrease").addEventListener("click", () => {
    if (fontIndex < fontSteps.length - 1) {
      fontIndex += 1;
      applyFont();
    }
  });

  // Hinglish transliteration toggle
  const translitBtn = document.getElementById("toggleTranslit");
  let showTranslit = localStorage.getItem("hc_translit") === "true";
  const applyTranslit = () => {
    document.body.classList.toggle("show-translit", showTranslit);
    translitBtn.setAttribute("aria-pressed", String(showTranslit));
    translitBtn.textContent = showTranslit ? "Hinglish: चालू" : "Hinglish: बंद";
    localStorage.setItem("hc_translit", String(showTranslit));
  };
  applyTranslit();

  translitBtn.addEventListener("click", () => {
    showTranslit = !showTranslit;
    applyTranslit();
  });

  // Theme toggle
  const themeBtn = document.getElementById("toggleTheme");
  let isDark = localStorage.getItem("hc_theme") === "dark";
  const applyTheme = () => {
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    themeBtn.setAttribute("aria-pressed", String(isDark));
    themeBtn.textContent = isDark ? "☀️ प्रातः मोड" : "🌙 संध्या मोड";
    localStorage.setItem("hc_theme", isDark ? "dark" : "light");
  };
  applyTheme();

  themeBtn.addEventListener("click", () => {
    isDark = !isDark;
    applyTheme();
  });

  // Paath counter
  const paathCountEl = document.getElementById("paathCount");
  let paathCount = Number(localStorage.getItem("hc_paath_count") ?? 0);
  const updateCount = () => {
    paathCountEl.textContent = String(paathCount);
    localStorage.setItem("hc_paath_count", String(paathCount));
  };
  updateCount();

  document.getElementById("completePaathBtn").addEventListener("click", () => {
    paathCount += 1;
    updateCount();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  document.getElementById("resetCount").addEventListener("click", () => {
    paathCount = 0;
    updateCount();
  });

  // Reading progress bar
  const progressBar = document.getElementById("readingProgress");
  window.addEventListener(
    "scroll",
    () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      progressBar.style.width = `${progress}%`;
    },
    { passive: true }
  );
}

function getBigramSet(str) {
  const clean = str.replace(/\s+/g, "");
  const set = new Set();
  for (let i = 0; i < clean.length - 1; i += 1) {
    set.add(clean.slice(i, i + 2));
  }
  return set;
}

function bigramSimilarity(a, b) {
  if (!a || !b) return 0;
  const setA = getBigramSet(a);
  const setB = getBigramSet(b);
  if (setA.size === 0 || setB.size === 0) return 0;
  let overlap = 0;
  setA.forEach((bg) => {
    if (setB.has(bg)) overlap += 1;
  });
  return (2 * overlap) / (setA.size + setB.size);
}

function getTrigrams(str) {
  const list = [];
  if (str.length < 3) {
    if (str.length > 0) list.push(str);
    return list;
  }
  for (let i = 0; i <= str.length - 3; i += 1) {
    list.push(str.slice(i, i + 3));
  }
  return list;
}

function trigramContainment(spokenCompact, lineCompact) {
  if (!spokenCompact || !lineCompact) return 0;
  if (spokenCompact.length >= 5 && lineCompact.includes(spokenCompact)) {
    return 0.95;
  }
  const spokenTrigrams = getTrigrams(spokenCompact);
  const lineSet = new Set(getTrigrams(lineCompact));
  if (spokenTrigrams.length === 0 || lineSet.size === 0) return 0;

  let hits = 0;
  spokenTrigrams.forEach((tg) => {
    if (lineSet.has(tg)) hits += 1;
  });

  // Containment: how much of what was just spoken matches this line
  const containment = hits / spokenTrigrams.length;
  // Coverage: prevents tiny 2-char accidental matches
  const coverage = hits / lineSet.size;
  return containment * 0.72 + coverage * 0.28;
}

function scoreSlice(sliceWords, entry) {
  if (sliceWords.length === 0) return 0;
  const spokenCompact = sliceWords.join("").replace(/[^a-z\u0900-\u097f]/g, "");
  const isLatin = /^[a-z]+$/.test(spokenCompact);
  const targetCompact = isLatin ? entry.enCompact : entry.compact;

  const trigramScore = trigramContainment(spokenCompact, targetCompact);

  let wordHits = 0;
  entry.words.forEach((w) => {
    if (
      sliceWords.some(
        (sw) => sw === w || (sw.length >= 2 && w.length >= 2 && (sw.includes(w) || w.includes(sw)))
      )
    ) {
      wordHits += 1;
    }
  });
  const wordScore = wordHits / Math.max(1, entry.words.length);

  return Math.max(trigramScore, wordScore * 0.75 + trigramScore * 0.25);
}

function scoreLineMatch(spokenWords, entry) {
  if (spokenWords.length === 0) return 0;
  const s3 = scoreSlice(spokenWords.slice(-3), entry);
  const s6 = scoreSlice(spokenWords.slice(-6), entry);
  return Math.max(s3, s6);
}

function findBestMatchingLine(transcripts, isMusicMode) {
  let bestOverallIdx = -1;
  let bestOverallScore = 0;

  transcripts.forEach((rawText) => {
    const norm = normalizeHindi(rawText);
    if (!norm) return;
    const spokenWords = norm.split(" ").filter(Boolean);
    if (spokenWords.length === 0) return;

    // 1. Prefer immediate next lines (forward-biased for instant transition)
    const windowStart = Math.max(0, currentLineIndex + 1);
    const windowEnd = Math.min(LINE_ENTRIES.length - 1, currentLineIndex + 6);
    let winIdx = -1;
    let winScore = 0;

    for (let i = windowStart; i <= windowEnd; i += 1) {
      const score = scoreLineMatch(spokenWords, LINE_ENTRIES[i]);
      if (score > winScore) {
        winScore = score;
        winIdx = i;
      }
    }

    const forwardThreshold = isMusicMode ? 0.28 : 0.36;
    if (winScore >= forwardThreshold && winScore > bestOverallScore) {
      bestOverallScore = winScore;
      bestOverallIdx = winIdx;
      return;
    }

    // 2. Check if user is still on current line
    const currentScore = scoreLineMatch(spokenWords, LINE_ENTRIES[currentLineIndex]);
    if (currentScore >= forwardThreshold) {
      return;
    }

    // 3. Global search in case user started from Chaupai 1 (skipping Doha) or jumped
    let globalIdx = -1;
    let globalScore = 0;
    for (let i = 0; i < LINE_ENTRIES.length; i += 1) {
      const score = scoreLineMatch(spokenWords, LINE_ENTRIES[i]);
      if (score > globalScore) {
        globalScore = score;
        globalIdx = i;
      }
    }

    if (globalScore >= 0.48 && globalScore > bestOverallScore) {
      bestOverallScore = globalScore;
      bestOverallIdx = globalIdx;
    }
  });

  return bestOverallIdx;
}

function setupMicSync() {
  const toggleBtn = document.getElementById("toggleMicSync");
  const statusBar = document.getElementById("micStatusBar");
  const statusText = document.getElementById("micStatusText");
  const musicModeBtn = document.getElementById("musicModeBtn");
  const autoPaceSelect = document.getElementById("autoPaceSelect");
  const stopBtn = document.getElementById("stopMicBtn");
  const prevBtn = document.getElementById("prevLineBtn");
  const nextBtn = document.getElementById("nextLineBtn");

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  let recognition = null;
  let ws = null;
  let audioCtx = null;
  let mediaStream = null;
  let processorNode = null;
  let isMusicMode = true;
  let autoPaceTimer = null;

  const clearAutoPace = () => {
    if (autoPaceTimer) {
      clearInterval(autoPaceTimer);
      autoPaceTimer = null;
    }
  };

  const resetAutoPace = () => {
    clearAutoPace();
    const intervalMs = Number(autoPaceSelect.value);
    if (isMicSyncActive && intervalMs > 0) {
      autoPaceTimer = setInterval(() => {
        if (currentLineIndex < LINE_ENTRIES.length - 1) {
          setActiveLine(currentLineIndex + 1, true);
        }
      }, intervalMs);
    }
  };

  musicModeBtn.addEventListener("click", () => {
    isMusicMode = !isMusicMode;
    musicModeBtn.setAttribute("aria-pressed", String(isMusicMode));
    musicModeBtn.textContent = isMusicMode ? "🎵 तेज़ मोड" : "🎙️ सामान्य";
  });

  autoPaceSelect.addEventListener("change", resetAutoPace);

  const cleanupWhisper = () => {
    if (processorNode) {
      processorNode.disconnect();
      processorNode = null;
    }
    if (audioCtx) {
      audioCtx.close().catch(() => {});
      audioCtx = null;
    }
    if (mediaStream) {
      mediaStream.getTracks().forEach((t) => t.stop());
      mediaStream = null;
    }
    if (ws) {
      try {
        ws.close();
      } catch (_) {
        // ignore close errors
      }
      ws = null;
    }
  };

  const stopSync = (message) => {
    isMicSyncActive = false;
    clearAutoPace();
    cleanupWhisper();
    document.body.classList.remove("mic-sync-active");
    toggleBtn.setAttribute("aria-pressed", "false");
    toggleBtn.textContent = "🎙️ लाइव पाठ";
    if (recognition) {
      try {
        recognition.stop();
      } catch (_) {
        // ignore stop errors
      }
    }
    if (message) {
      statusBar.hidden = false;
      statusText.textContent = message;
    } else {
      statusBar.hidden = true;
    }
  };

  const processTranscripts = (transcriptList, prefixLabel) => {
    const primary = transcriptList[0];
    if (!primary) return;
    const preview = primary.split(/\s+/).slice(-6).join(" ");
    statusText.textContent = `${prefixLabel}: "${preview}"`;

    const matchedIdx = findBestMatchingLine(transcriptList, isMusicMode);
    if (matchedIdx !== -1 && matchedIdx !== currentLineIndex) {
      setActiveLine(matchedIdx, true);
      resetAutoPace();
    }
  };

  const startBrowserFallback = () => {
    if (!SpeechRecognition) {
      stopSync("यह ब्राउज़र वॉइस पहचान सपोर्ट नहीं करता। कृपया Chrome या Safari का उपयोग करें।");
      return;
    }

    recognition = new SpeechRecognition();
    recognition.lang = "hi-IN";
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.maxAlternatives = 3;

    statusText.textContent = "ब्राउज़र माइक चालू... पाठ शुरू करें";

    recognition.onresult = (event) => {
      const altTranscripts = ["", "", ""];
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const res = event.results[i];
        for (let a = 0; a < 3; a += 1) {
          const t = res[a] ? res[a].transcript : res[0].transcript;
          altTranscripts[a] += " " + t;
        }
      }
      processTranscripts(
        altTranscripts.map((s) => s.trim()).filter(Boolean),
        "सुना"
      );
    };

    recognition.onerror = (event) => {
      if (event.error === "not-allowed" || event.error === "service-not-allowed") {
        stopSync("माइक की अनुमति नहीं मिली। कृपया ब्राउज़र में Mic Allow करें (HTTPS/localhost आवश्यक है)।");
      } else if (event.error === "no-speech") {
        statusText.textContent = "आवाज़ नहीं आ रही... (तेज़ संगीत में ऑटो-गति चुन सकते हैं)";
      } else if (event.error === "network") {
        statusText.textContent = "नेटवर्क त्रुटि — इंटरनेट कनेक्शन जांचें";
      }
    };

    recognition.onend = () => {
      if (isMicSyncActive) {
        setTimeout(() => {
          if (!isMicSyncActive) return;
          try {
            recognition.start();
          } catch (_) {
            // ignore rapid restart errors
          }
        }, 60);
      }
    };

    try {
      recognition.start();
    } catch (_) {
      stopSync("माइक शुरू नहीं हो सका। कृपया पुनः प्रयास करें।");
    }
  };

  const startWhisperSync = async () => {
    try {
      const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
      ws = new WebSocket(`${protocol}//${window.location.host}/ws`);
      ws.binaryType = "arraybuffer";

      mediaStream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: true
        }
      });

      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioCtx({ sampleRate: 16000 });
      const source = audioCtx.createMediaStreamSource(mediaStream);
      processorNode = audioCtx.createScriptProcessor(4096, 1, 1);

      processorNode.onaudioprocess = (e) => {
        if (!isMicSyncActive || !ws || ws.readyState !== WebSocket.OPEN) return;
        const input = e.inputBuffer.getChannelData(0);
        const pcm16 = new Int16Array(input.length);
        for (let i = 0; i < input.length; i += 1) {
          const s = Math.max(-1, Math.min(1, input[i]));
          pcm16[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
        }
        ws.send(pcm16.buffer);
      };

      source.connect(processorNode);
      processorNode.connect(audioCtx.destination);

      ws.onopen = () => {
        statusText.textContent = "🤖 Whisper AI चालू — पाठ या YouTube शुरू करें";
      };

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          if (data.text) {
            processTranscripts([data.text], "🤖 Whisper");
          }
        } catch (_) {
          // ignore malformed payload
        }
      };

      ws.onerror = () => {
        if (isMicSyncActive) {
          cleanupWhisper();
          startBrowserFallback();
        }
      };
    } catch (_) {
      cleanupWhisper();
      startBrowserFallback();
    }
  };

  const startSync = async () => {
    isMicSyncActive = true;
    document.body.classList.add("mic-sync-active");
    toggleBtn.setAttribute("aria-pressed", "true");
    toggleBtn.textContent = "🎙️ लाइव: चालू";
    statusBar.hidden = false;
    statusText.textContent = "माइक शुरू हो रहा है...";
    setActiveLine(currentLineIndex, true);
    resetAutoPace();

    let hasWhisperServer = false;
    try {
      const resp = await fetch("/api/health", { cache: "no-store" });
      if (resp.ok) hasWhisperServer = true;
    } catch (_) {
      hasWhisperServer = false;
    }

    if (hasWhisperServer && navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      await startWhisperSync();
    } else {
      startBrowserFallback();
    }
  };

  toggleBtn.addEventListener("click", () => {
    if (isMicSyncActive) {
      stopSync();
    } else {
      startSync();
    }
  });

  stopBtn.addEventListener("click", () => stopSync());

  prevBtn.addEventListener("click", () => {
    setActiveLine(Math.max(0, currentLineIndex - 1), true);
    resetAutoPace();
  });

  nextBtn.addEventListener("click", () => {
    setActiveLine(Math.min(LINE_ENTRIES.length - 1, currentLineIndex + 1), true);
    resetAutoPace();
  });
}

renderAllVerses();
setupControls();
setupMicSync();
