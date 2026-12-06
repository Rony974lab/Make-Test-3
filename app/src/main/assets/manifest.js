// WBPSC 13-Subject Master Manifest & Lazy Loader
window.WBPSC_DATA = window.WBPSC_DATA || {};
window.WBPSC_SUBJECTS = [
  {
    "key": "history",
    "name": "Indian History & National Movement",
    "file": "data/01_history.js",
    "count": 6364,
    "starred": 1023
  },
  {
    "key": "art_culture",
    "name": "Art & Culture",
    "file": "data/02_art_culture.js",
    "count": 583,
    "starred": 51
  },
  {
    "key": "geography",
    "name": "Indian & West Bengal Geography",
    "file": "data/03_geography.js",
    "count": 3415,
    "starred": 409
  },
  {
    "key": "environment",
    "name": "Environment, Ecology & Industrial Safety",
    "file": "data/04_environment.js",
    "count": 1618,
    "starred": 170
  },
  {
    "key": "polity",
    "name": "Indian Polity & Constitution",
    "file": "data/05_polity.js",
    "count": 3521,
    "starred": 434
  },
  {
    "key": "economy",
    "name": "Indian Economy, Planning & WB Industry",
    "file": "data/06_economy.js",
    "count": 2726,
    "starred": 181
  },
  {
    "key": "physics",
    "name": "Physics",
    "file": "data/07_physics.js",
    "count": 1853,
    "starred": 76
  },
  {
    "key": "chemistry",
    "name": "Chemistry",
    "file": "data/08_chemistry.js",
    "count": 1464,
    "starred": 82
  },
  {
    "key": "biology",
    "name": "Biology",
    "file": "data/09_biology.js",
    "count": 2391,
    "starred": 184
  },
  {
    "key": "computer_it",
    "name": "Computer, Science & Technology",
    "file": "data/10_computer_it.js",
    "count": 433,
    "starred": 9
  },
  {
    "key": "static_gk",
    "name": "Static GK & Current Affairs",
    "file": "data/11_static_gk.js",
    "count": 672,
    "starred": 144
  },
  {
    "key": "english",
    "name": "General English (Grammar & Vocabulary)",
    "file": "data/12_english.js",
    "count": 432,
    "starred": 148
  },
  {
    "key": "math_gi",
    "name": "Mathematics & General Mental Ability",
    "file": "data/13_math_gi.js",
    "count": 664,
    "starred": 34
  }
];

window.loadWbpscSubject = function(subjectKey) {
  return new Promise((resolve, reject) => {
    if (window.WBPSC_DATA[subjectKey]) {
      return resolve(window.WBPSC_DATA[subjectKey]);
    }
    const meta = window.WBPSC_SUBJECTS.find(s => s.key === subjectKey);
    if (!meta) return reject(new Error("Unknown subject: " + subjectKey));
    const script = document.createElement("script");
    script.src = meta.file;
    script.onload = () => resolve(window.WBPSC_DATA[subjectKey] || []);
    script.onerror = () => reject(new Error("Failed to load " + meta.file));
    document.head.appendChild(script);
  });
};
