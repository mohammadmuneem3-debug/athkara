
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

// DAILY QURAN VERSE

// DAILY QURAN VERSE
// DAILY QURAN VERSE


function displayDailyVerse() {
  const container = document.getElementById("dailyVerseContainer");

  if (!container) return;

  const today = new Date();

  const startOfYear = new Date(today.getFullYear(), 0, 0);
  const dayOfYear = Math.floor(
    (today - startOfYear) / (1000 * 60 * 60 * 24)
  );

  const verseIndex = (dayOfYear - 1) % verses.length;
  const verse = verses[verseIndex];

  // Create one daily verse card
  const card = document.createElement("div");
  card.className = "collection-card daily-verse-card";

  const label = document.createElement("small");
  label.className = "daily-verse-label";
  label.textContent = "VERSE OF THE DAY";

  // Only ONE date element
  const date = document.createElement("small");
  date.className = "daily-verse-date";
  date.textContent = today.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  const arabic = document.createElement("div");
  arabic.className = "arabic-text daily-verse-arabic";
  arabic.dir = "rtl";
  arabic.textContent = verse.arabic;

  const divider = document.createElement("div");
  divider.className = "daily-verse-divider";

  const translation = document.createElement("p");
  translation.className = "daily-verse-translation";
  translation.textContent = verse.translation;

  const reference = document.createElement("small");
  reference.className = "daily-verse-reference";
  reference.textContent = verse.reference;

  const reminder = document.createElement("small");
  reminder.className = "daily-verse-reminder";
  reminder.textContent =
    "A new verse arrives tomorrow, InshaAllah.";

  card.append(
    label,
    date,
    arabic,
    divider,
    translation,
    reference,
    reminder
  );

  // Replace old content completely
  container.replaceChildren(card);

  // Update Home page
  document.getElementById("homeVerseArabic").textContent =
    verse.arabic;

  document.getElementById("homeVerseTranslation").textContent =
    verse.translation;

  document.getElementById("homeVerseReference").textContent =
    verse.reference;
}




let currentVerse = 0;
let dailyVerseIndex = 0;


// HADITH COLLECTION
// Reference: Sahih al-Bukhari 6407.

const hadiths = [
  {
    title: "Actions and Intentions",
    text: "Actions are judged by intentions, and every person will have what they intended.",
    source: "Sahih al-Bukhari 1"
  },
  {
    title: "A True Muslim",
    text: "A Muslim is the one from whose tongue and hands other Muslims are safe.",
    source: "Sahih al-Bukhari 10"
  },
  {
    title: "Wish Good for Others",
    text: "None of you truly believes until he loves for his brother what he loves for himself.",
    source: "Sahih al-Bukhari 13"
  },
  {
    title: "Make Things Easy",
    text: "Make things easy and do not make things difficult. Give glad tidings and do not drive people away.",
    source: "Sahih al-Bukhari 69"
  },
  {
    title: "Learn the Quran",
    text: "The best among you are those who learn the Quran and teach it.",
    source: "Sahih al-Bukhari 5027"
  },
{
  title: "Speak Good or Remain Silent",
  text: "Whoever believes in Allah and the Last Day should not harm their neighbour, honour their guest, and speak good or remain silent.",
  source: "Sahih al-Bukhari 6018"
},
  {
    title: "Do Not Become Angry",
    text: "The Prophet ﷺ repeatedly advised: Do not become angry.",
    source: "Sahih al-Bukhari 6116"
  },
  {
    title: "Remember Allah",
    text: "The example of one who remembers his Lord compared with one who does not is like the living and the dead.",
    source: "Sahih al-Bukhari 6407"
  },
  {
    title: "The Virtue of Tasbih",
    text: "Whoever says Subhan Allah wa bihamdihi one hundred times a day will have their sins forgiven, even if they are like the foam of the sea.",
    source: "Sahih al-Bukhari 6405"
  },
  {
    title: "Two Beautiful Expressions",
    text: "Two expressions are light on the tongue, heavy on the scales, and beloved to the Most Merciful: Subhan Allah al-Azim and Subhan Allah wa bihamdihi.",
    source: "Sahih al-Bukhari 6406"
  },
  {
    title: "Be Merciful",
    text: "Those who are merciful will be shown mercy by the Most Merciful. Be merciful to those on earth, and the One above the heavens will have mercy upon you.",
    source: "Jami at-Tirmidhi 1924"
  },
  {
    title: "Believers Are Like One Body",
    text: "The believers, in their mutual kindness, compassion and sympathy, are like one body. When one part suffers, the whole body responds with sleeplessness and fever.",
    source: "Sahih al-Bukhari 6011"
  },
  {
    title: "Show Mercy",
    text: "He who does not show mercy to others will not be shown mercy.",
    source: "Sahih al-Bukhari 6013"
  },
  {
    title: "Care for Animals",
    text: "There is a reward for serving any living creature.",
    source: "Sahih al-Bukhari 6009"
  },
  {
    title: "Planting Is Charity",
    text: "If a Muslim plants a tree or sows seeds, and a bird, person or animal eats from it, it is regarded as charity for them.",
    source: "Sahih al-Bukhari 2320"
  },
  {
  title: "Everyday Acts of Charity",
  text: "A good word is charity, and removing something harmful from the road is charity.",
  source: "Sahih al-Bukhari 2989"
},
  {
    title: "The Value of Charity",
    text: "Protect yourself from the Fire, even if by giving half a date in charity.",
    source: "Sahih al-Bukhari 1417"
  },
 {
  title: "The Prophet's Ablution",
  text: "The Prophet ﷺ used to perform ablution with one Mudd of water.",
  source: "Sahih al-Bukhari 201"
},
{
  title: "Faith and Good Character",
  text: "The most complete believers in faith are those with the best character, and the best of you are those who are best to their women.",
  source: "Jami at-Tirmidhi 1162"
},
  
  {
    title: "Every Good Deed Is Charity",
    text: "Every good deed is charity.",
    source: "Sahih al-Bukhari 6021"
  },
  {
    title: "Be Strong in Faith",
    text: "A strong believer is better and more beloved to Allah than a weak believer, and there is good in both.",
    source: "Sahih Muslim 2664"
  },
  {
    title: "Allah Looks at Your Heart",
    text: "Allah does not look at your faces or your wealth, but He looks at your hearts and your deeds.",
    source: "Sahih Muslim 2564c"
  },
  {
    title: "Purification Is Half of Faith",
    text: "Purification is half of faith.",
    source: "Sahih Muslim 223"
  },
  {
    title: "Help Your Brother",
    text: "Whoever fulfils the needs of his brother, Allah will fulfil his needs. Whoever relieves a Muslim's distress, Allah will relieve his distress on the Day of Resurrection.",
    source: "Sahih al-Bukhari 2442"
  },
  {
    title: "Prayer in Congregation",
    text: "Prayer in congregation is twenty-seven times superior to prayer offered individually.",
    source: "Sahih al-Bukhari 645"
  },
  {
    title: "Consistency in Good Deeds",
    text: "The most beloved deeds to Allah are those done regularly, even if they are few.",
    source: "Sahih al-Bukhari 6464"
  },
  {
    title: "Truthfulness",
    text: "Truthfulness leads to righteousness, and righteousness leads to Paradise.",
    source: "Sahih al-Bukhari 6094"
  },
  {
    title: "Guide Others to Good",
    text: "Whoever guides someone to something good will have a reward similar to that of the person who does it.",
    source: "Sahih Muslim 1893a"
  },
  {
    title: "A Smile Is Charity",
    text: "Your smiling in the face of your brother is charity.",
    source: "Jami at-Tirmidhi 1956"
  },
  {
    title: "Seek Knowledge",
    text: "Whoever follows a path in pursuit of knowledge, Allah will make a path to Paradise easy for them.",
    source: "Sunan Ibn Majah 225"
  }
];
console.log("Total Hadiths:", hadiths.length);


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
// QURAN DISPLAY
function displayVerse() {
  const verse = verses[currentVerse];

  document.getElementById("quranArabic").textContent = verse.arabic;
  document.getElementById("quranTranslation").textContent = verse.translation;
  document.getElementById("quranReference").textContent = verse.reference;

  // Keep Home page showing the daily verse
  const dailyVerse = verses[dailyVerseIndex];

  document.getElementById("homeVerseArabic").textContent = dailyVerse.arabic;
  document.getElementById("homeVerseTranslation").textContent = dailyVerse.translation;
  document.getElementById("homeVerseReference").textContent = dailyVerse.reference;
}

document.getElementById("nextVerse").addEventListener("click", () => {
  currentVerse = (currentVerse + 1) % verses.length;
  displayVerse();
});

document.getElementById("previousVerse").addEventListener("click", () => {
  currentVerse = (currentVerse - 1 + verses.length) % verses.length;
  displayVerse();
});

// HADITH OF THE DAY

function displayHadiths() {
  const container = document.getElementById("hadithContainer");

  container.innerHTML = "";

  // Get today's date
  const today = new Date();
  const startOfYear = new Date(today.getFullYear(), 0, 0);
  const dayOfYear = Math.floor(
    (today - startOfYear) / (1000 * 60 * 60 * 24)
  );

  // Select one Hadith for today
  const hadithIndex = (dayOfYear - 1) % hadiths.length;
  const hadith = hadiths[hadithIndex];
  // Update the Home page Hadith preview
const homeHadith = document.querySelector(".hadith-preview");

if (homeHadith) {
  homeHadith.textContent = hadith.text;
}

  // Create Hadith card
  const card = document.createElement("div");
  card.className = "collection-card";

  const label = document.createElement("small");
  label.textContent = "HADITH OF THE DAY";


  // Today's date
  const dateLabel = document.createElement("small");
  dateLabel.textContent = today.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  // Daily reminder
  const reminder = document.createElement("small");
  reminder.textContent = "A new Hadith arrives tomorrow, InshaAllah.";
 label.className = "hadith-label";
dateLabel.className = "hadith-date";
reminder.className = "hadith-reminder";

  const title = document.createElement("h3");
  title.textContent = hadith.title;

  const text = document.createElement("p");
  text.textContent = hadith.text;

  const source = document.createElement("small");
  source.textContent = hadith.source;

  card.append(label, dateLabel, title, text, source, reminder);
  container.appendChild(card);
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
  displayDailyVerse();
  displayHadiths();
  displayDuas();
  displaySalah();
  displayDeeds();
  updateDhikrDisplay();
  updateDashboard();

  console.log("ATHKARA successfully initialized.");
}

initializeAthkara();
