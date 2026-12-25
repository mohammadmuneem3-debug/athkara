
/* =====================================
   ATHKARA
   Created by Mohammad Muneem
   Daily Islamic Companion
===================================== */

// DAILY DATA
const today = new Date().toLocaleDateString("en-CA");

const STORAGE_KEY = "athkara_daily_" + today;

function loadDailyData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : {};
  } catch {
    return {};
  }
}

let dailyData = loadDailyData();

dailyData.dhikrCounts ||= {};
dailyData.salah ||= {};
dailyData.deeds ||= {};

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(dailyData));
}


// QURAN VERSES
// English meanings with Quran references.


const verses = [
  {
    arabic: "وَاذْكُرُوا اللَّهَ كَثِيرًا",
    translation: "And remember Allah often.",
    reference: "Surah Al-Ahzab 33:41"
  },
  {
    arabic: "فَاذْكُرُونِي أَذْكُرْكُمْ",
    translation: "So remember Me; I will remember you.",
    reference: "Surah Al-Baqarah 2:152"
  },
  {
    arabic: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
    translation: "Surely in the remembrance of Allah do hearts find comfort.",
    reference: "Surah Ar-Ra'd 13:28"
  },
  {
    arabic: "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا",
    translation: "Allah does not burden a soul beyond what it can bear.",
    reference: "Surah Al-Baqarah 2:286"
  },
  {
    arabic: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا",
    translation: "Indeed, with hardship comes ease.",
    reference: "Surah Ash-Sharh 94:5"
  },
  {
    arabic: "وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنْتُمُ الْأَعْلَوْنَ إِنْ كُنْتُمْ مُؤْمِنِينَ",
    translation: "Do not lose heart or grieve; you will have the upper hand if you are believers.",
    reference: "Surah Ali 'Imran 3:139"
  },
  {
    arabic: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
    translation: "Allah is sufficient for us, and He is the best Disposer of affairs.",
    reference: "Surah Ali 'Imran 3:173"
  },
  {
    arabic: "وَهُوَ مَعَكُمْ أَيْنَ مَا كُنْتُمْ",
    translation: "And He is with you wherever you are.",
    reference: "Surah Al-Hadid 57:4"
  }
];


let currentVerse = 0;


// HADITH COLLECTION
// Reference: Sahih al-Bukhari 6407.

const hadiths = [
  {
    title: "Remembering Allah",
    text: "The example of one who remembers his Lord in comparison to one who does not remember his Lord is that of a living creature compared to a dead one.",
    source: "Sahih al-Bukhari 6407"
  }
];


// DUAS FROM THE QURAN
// Arabic, transliteration and English meanings.

const duas = [
  {
    title: "Dua for Good in This Life and the Hereafter",
    arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
    transliteration: "Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina adhaban-nar.",
    meaning: "Our Lord, give us good in this world and good in the Hereafter and protect us from the punishment of the Fire.",
    reference: "Surah Al-Baqarah 2:201"
  },
  {
    title: "Dua for Knowledge",
    arabic: "رَبِّ زِدْنِي عِلْمًا",
    transliteration: "Rabbi zidni ilma.",
    meaning: "My Lord, increase me in knowledge.",
    reference: "Surah Ta-Ha 20:114"
  },
  {
    title: "Dua for Guidance",
    arabic: "رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً إِنَّكَ أَنتَ الْوَهَّابُ",
    transliteration: "Rabbana la tuzigh qulubana ba'da idh hadaytana wa hab lana min ladunka rahmah, innaka antal-Wahhab.",
    meaning: "Our Lord, let not our hearts deviate after You have guided us and grant us mercy from Yourself. Indeed, You are the Bestower.",
    reference: "Surah Ali 'Imran 3:8"
  }
];


// GOOD DEEDS
const goodDeeds = [
  "Help someone in need",
  "Be kind to your parents",
  "Give charity (Sadaqah)",
  "Visit or contact a relative",
  "Speak kindly to someone",
  "Help with household work",
  "Make dua for someone",
  "Remove something harmful from a path"
];


// PRAYERS
const prayers = [
  "Fajr",
  "Dhuhr",
  "Asr",
  "Maghrib",
  "Isha"
];


// NAVIGATION
const pageTitles = {
  home: "Assalamu Alaikum 🤍",
  dhikr: "Digital Tasbeeh",
  quran: "Quran Reminder",
  hadith: "Hadith Collection",
  dua: "Dua Collection",
  salah: "Salah Tracker",
  deeds: "Good Deeds"
};

function showPage(pageName) {
  const page = document.getElementById(pageName);

  if (!page) return;

  document.querySelectorAll(".page").forEach(section => {
    section.classList.remove("active");
  });

  page.classList.add("active");

  document.querySelectorAll(".nav-link").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.page === pageName
    );
  });

  document.getElementById("pageTitle").textContent =
    pageTitles[pageName] || "ATHKARA";

  document.getElementById("sidebar").classList.remove("open");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  updateDashboard();
}

document.querySelectorAll("[data-page]").forEach(button => {
  button.addEventListener("click", () => {
    showPage(button.dataset.page);
  });
});

document.querySelectorAll("[data-goto]").forEach(button => {
  button.addEventListener("click", () => {
    showPage(button.dataset.goto);
  });
});


// MOBILE MENU
document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
});


// CURRENT DATE
function updateDate() {
  const dateElement = document.getElementById("currentDate");

  dateElement.textContent = new Date().toLocaleDateString(
    "en-IN",
    {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric"
    }
  );
}


// TASBEEH
let target = 33;

const dhikrSelect = document.getElementById("dhikrSelect");
const dhikrCount = document.getElementById("dhikrCount");
const targetDisplay = document.getElementById("targetDisplay");

function getSelectedDhikr() {
  return dhikrSelect.value;
}

function getCurrentCount() {
  return dailyData.dhikrCounts[getSelectedDhikr()] || 0;
}

function updateDhikrDisplay() {
  dhikrCount.textContent = getCurrentCount();
  targetDisplay.textContent = target;

  document.querySelectorAll("[data-target]").forEach(button => {
    button.classList.toggle(
      "selected",
      Number(button.dataset.target) === target
    );
  });

  updateDashboard();
}

document.querySelectorAll("[data-target]").forEach(button => {
  button.addEventListener("click", () => {
    target = Number(button.dataset.target);
    updateDhikrDisplay();
  });
});

dhikrSelect.addEventListener("change", updateDhikrDisplay);

document.getElementById("tasbeehButton").addEventListener("click", () => {
  const selected = getSelectedDhikr();

  dailyData.dhikrCounts[selected] = getCurrentCount() + 1;

  saveData();
  updateDhikrDisplay();

  if (getCurrentCount() === target) {
    document.getElementById("tasbeehButton").textContent =
      "TARGET COMPLETED ✓";
  } else {
    document.getElementById("tasbeehButton").textContent =
      "TAP TO COUNT";
  }
});

document.getElementById("resetDhikr").addEventListener("click", () => {
  const confirmed = confirm("Reset the counter for this Dhikr?");

  if (!confirmed) return;

  dailyData.dhikrCounts[getSelectedDhikr()] = 0;

  saveData();

  document.getElementById("tasbeehButton").textContent =
    "TAP TO COUNT";

  updateDhikrDisplay();
});


// QURAN DISPLAY
function displayVerse() {
  const verse = verses[currentVerse];

  document.getElementById("quranArabic").textContent =
    verse.arabic;

  document.getElementById("quranTranslation").textContent =
    verse.translation;

  document.getElementById("quranReference").textContent =
    verse.reference;

  document.getElementById("homeVerseArabic").textContent =
    verses[0].arabic;

  document.getElementById("homeVerseTranslation").textContent =
    verses[0].translation;

  document.getElementById("homeVerseReference").textContent =
    verses[0].reference;
}

document.getElementById("nextVerse").addEventListener("click", () => {
  currentVerse = (currentVerse + 1) % verses.length;
  displayVerse();
});

document.getElementById("previousVerse").addEventListener("click", () => {
  currentVerse = (currentVerse - 1 + verses.length) % verses.length;
  displayVerse();
});


// HADITH DISPLAY
function displayHadiths() {
  const container = document.getElementById("hadithContainer");

  container.innerHTML = "";

  hadiths.forEach(hadith => {
    const card = document.createElement("div");

    card.className = "collection-card";

    const title = document.createElement("h3");
    title.textContent = hadith.title;

    const text = document.createElement("p");
    text.textContent = hadith.text;

    const source = document.createElement("small");
    source.textContent = hadith.source;

    card.append(title, text, source);
    container.appendChild(card);
  });
}


// DUA DISPLAY
function displayDuas() {
  const container = document.getElementById("duaContainer");

  container.innerHTML = "";

  duas.forEach(dua => {
    const card = document.createElement("div");

    card.className = "collection-card";

    const title = document.createElement("h3");
    title.textContent = dua.title;

    const arabic = document.createElement("div");
    arabic.className = "arabic-text";
    arabic.textContent = dua.arabic;

    const transliteration = document.createElement("p");
    transliteration.textContent = dua.transliteration;

    const meaning = document.createElement("p");
    meaning.textContent = dua.meaning;

    const reference = document.createElement("small");
    reference.textContent = dua.reference;

    card.append(
      title,
      arabic,
      transliteration,
      meaning,
      reference
    );

    container.appendChild(card);
  });
}


// SALAH TRACKER
function displaySalah() {
  const container = document.getElementById("salahList");

  container.innerHTML = "";

  prayers.forEach(prayer => {
    const row = document.createElement("label");
    row.className = "prayer-row";

    const name = document.createElement("span");
    name.textContent = prayer;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = dailyData.salah[prayer] === true;

    checkbox.addEventListener("change", () => {
      dailyData.salah[prayer] = checkbox.checked;

      saveData();
      updateSalah();
    });

    row.append(name, checkbox);
    container.appendChild(row);
  });

  updateSalah();
}

function updateSalah() {
  const completed = prayers.filter(
    prayer => dailyData.salah[prayer] === true
  ).length;

  document.getElementById("salahCount").textContent =
    completed + " / 5";

  document.getElementById("salahProgress").style.width =
    (completed / 5 * 100) + "%";

  document.getElementById("homeSalah").textContent =
    completed + " / 5";

  updateDashboard();
}


// GOOD DEEDS TRACKER
function displayDeeds() {
  const container = document.getElementById("deedsList");

  container.innerHTML = "";

  goodDeeds.forEach((deed, index) => {
    const row = document.createElement("label");
    row.className = "deed-row";

    const name = document.createElement("span");
    name.textContent = deed;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = dailyData.deeds[index] === true;

    checkbox.addEventListener("change", () => {
      dailyData.deeds[index] = checkbox.checked;

      saveData();
      updateDashboard();
    });

    row.append(name, checkbox);
    container.appendChild(row);
  });
}


// DASHBOARD STATISTICS
function updateDashboard() {
  const totalDhikr = Object.values(dailyData.dhikrCounts)
    .reduce((total, count) => total + count, 0);

  const completedSalah = prayers.filter(
    prayer => dailyData.salah[prayer] === true
  ).length;

  const completedDeeds = goodDeeds.filter(
    (deed, index) => dailyData.deeds[index] === true
  ).length;

  const progress = Math.round(
    ((completedSalah + completedDeeds) / 13) * 100
  );

  document.getElementById("homeDhikr").textContent = totalDhikr;

  document.getElementById("homeSalah").textContent =
    completedSalah + " / 5";

  document.getElementById("homeDeeds").textContent =
    completedDeeds;

  document.getElementById("homeProgress").textContent =
    progress + "%";
}


// INITIALIZE WEBSITE
function initializeAthkara() {
  updateDate();
  displayVerse();
  displayHadiths();
  displayDuas();
  displaySalah();
  displayDeeds();
  updateDhikrDisplay();
  updateDashboard();

  console.log("ATHKARA successfully initialized.");
}

initializeAthkara();
