
// ==========================================
// PUZZLE BANK
// ==========================================

const puzzleBank = [
  {
    name: "Day 1",
    rows: [
      "Things associated with sadness",
      "Places to sleep",
      "Baseball",
      "Gardening",
      "Low-pitched sounds"
    ],
    columns: ["Colours", "Furniture", "Sports equipment", "Garden tools", "Musical instruments"],
    answers: [
      ["BLUE", "HEART", "BAT", "WEEP", "BLUES"],
      ["DREAM", "BED", "PILLOW", "REST", "BASS"],
      ["RED", "BENCH", "BAT", "GLOVE", "CATCH"],
      ["GREEN", "SHED", "SPADE", "RAKE", "GROW"],
      ["BLUE", "SOFA", "BASS", "DRUM", "TUBA"]
    ],
    missingCells: [
      {row: 0, column: 0, accepted: ["BLUE"]},
      {row: 1, column: 1, accepted: ["BED"]},
      {row: 2, column: 2, accepted: ["BAT"]},
      {row: 3, column: 3, accepted: ["RAKE"]},
      {row: 4, column: 4, accepted: ["TUBA"]}
    ]
  },
  {
    name: "Day 2",
    rows: ["Beach", "Forest", "Desert", "Farm", "City"],
    columns: ["Plants", "Animals", "Structures", "Landscape features", "Objects & equipment"],
    answers: [
      ["SEAWEED", "CRAB", "PIER", "DUNE", "SURFBOARD"],
      ["FERN", "DEER", "CABIN", "CLEARING", "AXE"],
      ["CACTUS", "CAMEL", "TENT", "OASIS", "COMPASS"],
      ["WHEAT", "COW", "BARN", "PASTURE", "TRACTOR"],
      ["TREE", "PIGEON", "SKYSCRAPER", "RIVER", "BICYCLE"]
    ],
    missingCells: [
      {row: 0, column: 1, accepted: ["CRAB"]},
      {row: 0, column: 2, accepted: ["PIER"]},
      {row: 1, column: 1, accepted: ["DEER"]},
      {row: 1, column: 4, accepted: ["AXE"]},
      {row: 2, column: 0, accepted: ["CACTUS"]},
      {row: 2, column: 1, accepted: ["CAMEL"]},
      {row: 3, column: 0, accepted: ["WHEAT"]},
      {row: 3, column: 1, accepted: ["COW"]},
      {row: 4, column: 2, accepted: ["SKYSCRAPER"]},
      {row: 4, column: 4, accepted: ["BICYCLE"]}
    ]
  },
  {
    name: "Day 3",
    rows: ["Football", "Tennis", "Cricket", "Swimming", "Golf"],
    columns: ["Equipment", "Playing area", "Actions", "Clothing", "Game terms"],
    answers: [
      ["BALL", "PITCH", "PASS", "BOOTS", "GOAL"],
      ["RACKET", "COURT", "SERVE", "SKIRT", "ACE"],
      ["BAT", "OVAL", "BOWL", "PADS", "WICKET"],
      ["GOGGLES", "POOL", "DIVE", "SWIMSUIT", "LAP"],
      ["CLUB", "COURSE", "PUTT", "GLOVE", "BIRDIE"]
    ],
    missingCells: [
      {row: 0, column: 0, accepted: ["BALL"]},
      {row: 0, column: 2, accepted: ["PASS"]},
      {row: 1, column: 1, accepted: ["COURT"]},
      {row: 1, column: 4, accepted: ["ACE"]},
      {row: 2, column: 0, accepted: ["BAT"]},
      {row: 2, column: 3, accepted: ["PADS"]},
      {row: 3, column: 2, accepted: ["DIVE"]},
      {row: 3, column: 4, accepted: ["LAP"]},
      {row: 4, column: 1, accepted: ["COURSE"]},
      {row: 4, column: 3, accepted: ["GLOVE"]}
    ]
  },
  {
    name: "Day 4",
    rows: ["Rock", "Jazz", "Classical", "Hip-hop", "Country"],
    columns: ["Instruments", "Vocalists", "Musical features", "Performance settings", "Song / piece types"],
    answers: [
      ["GUITAR", "SINGER", "RIFF", "ARENA", "ANTHEM"],
      ["SAXOPHONE", "SCAT SINGER", "SWING", "JAZZ CLUB", "STANDARD"],
      ["VIOLIN", "SOPRANO", "CRESCENDO", "CONCERT HALL", "SONATA"],
      ["TURNTABLES", "RAPPER", "BEAT", "BLOCK PARTY", "FREESTYLE"],
      ["BANJO", "CROONER", "TWANG", "HONKY-TONK", "BALLAD"]
    ],
    missingCells: [
      {row: 0, column: 0, accepted: ["GUITAR"]},
      {row: 0, column: 2, accepted: ["RIFF"]},
      {row: 1, column: 1, accepted: ["SCAT SINGER"]},
      {row: 1, column: 4, accepted: ["STANDARD"]},
      {row: 2, column: 0, accepted: ["VIOLIN"]},
      {row: 2, column: 3, accepted: ["CONCERT HALL"]},
      {row: 3, column: 2, accepted: ["BEAT"]},
      {row: 3, column: 4, accepted: ["FREESTYLE"]},
      {row: 4, column: 1, accepted: ["CROONER"]},
      {row: 4, column: 3, accepted: ["HONKY-TONK"]}
    ]
  },
  {
    name: "Day 5",
    rows: ["Volcanoes", "Ballet", "Spaceflight", "Banking", "Beekeeping"],
    columns: ["Hazards", "Equipment", "Specialists", "Actions", "Outcomes"],
    answers: [
      ["LAVA", "SEISMOMETER", "GEOLOGIST", "ERUPT", "ASHFALL"],
      ["INJURY", "POINTE SHOES", "DANCER", "PIROUETTE", "PAS DE DEUX"],
      ["RADIATION", "SPACE SUIT", "ASTRONAUT", "DOCK", "ORBIT"],
      ["FRAUD", "LEDGER", "TELLER", "DEPOSIT", "INTEREST"],
      ["STING", "SMOKER", "APIARIST", "INSPECT", "HONEY"]
    ],
    missingCells: [
      {row: 0, column: 0, accepted: ["LAVA"]},
      {row: 0, column: 2, accepted: ["GEOLOGIST"]},
      {row: 1, column: 1, accepted: ["POINTE SHOES"]},
      {row: 1, column: 4, accepted: ["PAS DE DEUX"]},
      {row: 2, column: 0, accepted: ["RADIATION"]},
      {row: 2, column: 1, accepted: ["SPACE SUIT"]},
      {row: 3, column: 2, accepted: ["TELLER"]},
      {row: 3, column: 4, accepted: ["INTEREST"]},
      {row: 4, column: 1, accepted: ["SMOKER"]},
      {row: 4, column: 3, accepted: ["INSPECT"]}
    ]
  },
  {
    name: "Day 6",
    rows: ["Cooking", "Theatre", "Weather", "Photography", "Sailing"],
    columns: ["People", "Equipment", "Actions", "Materials", "Places"],
    answers: [
      ["CHEF", "OVEN", "BAKE", "FLOUR", "KITCHEN"],
      ["ACTOR", "SPOTLIGHT", "PERFORM", "COSTUME", "THEATRE"],
      ["FORECASTER", "BAROMETER", "RAIN", "CLOUD", "SKY"],
      ["MODEL", "CAMERA", "FOCUS", "FILM", "STUDIO"],
      ["SKIPPER", "COMPASS", "TACK", "SAIL", "HARBOUR"]
    ],
    missingCells: [
      {row: 0, column: 0, accepted: ["CHEF"]},
      {row: 0, column: 2, accepted: ["BAKE"]},
      {row: 1, column: 1, accepted: ["SPOTLIGHT"]},
      {row: 1, column: 3, accepted: ["COSTUME"]},
      {row: 2, column: 0, accepted: ["FORECASTER"]},
      {row: 2, column: 1, accepted: ["BAROMETER"]},
      {row: 3, column: 2, accepted: ["FOCUS"]},
      {row: 3, column: 4, accepted: ["STUDIO"]},
      {row: 4, column: 1, accepted: ["COMPASS"]},
      {row: 4, column: 3, accepted: ["SAIL"]}
    ]
  },
  {
    name: "Day 7",
    rows: ["Architecture", "Music", "Astronomy", "Gardening", "Medicine"],
    columns: ["People", "Equipment", "Actions", "Materials", "Places"],
    answers: [
      ["MASON", "DRAFTING TABLE", "DESIGN", "CONCRETE", "SKYSCRAPER"],
      ["PIANIST", "METRONOME", "COMPOSE", "SHEET MUSIC", "CONCERT HALL"],
      ["COSMONAUT", "TELESCOPE", "OBSERVE", "HYDROGEN", "OBSERVATORY"],
      ["FLORIST", "TROWEL", "PRUNE", "COMPOST", "GREENHOUSE"],
      ["PARAMEDIC", "SCALPEL", "DIAGNOSE", "SUTURES", "CLINIC"]
    ],
    missingCells: [
      {row: 0, column: 0, accepted: ["MASON"]},
      {row: 0, column: 2, accepted: ["DESIGN"]},
      {row: 1, column: 1, accepted: ["METRONOME"]},
      {row: 1, column: 3, accepted: ["SHEET MUSIC"]},
      {row: 2, column: 0, accepted: ["COSMONAUT"]},
      {row: 2, column: 1, accepted: ["TELESCOPE"]},
      {row: 3, column: 2, accepted: ["PRUNE"]},
      {row: 3, column: 4, accepted: ["GREENHOUSE"]},
      {row: 4, column: 1, accepted: ["SCALPEL"]},
      {row: 4, column: 3, accepted: ["SUTURES"]}
    ]
  }
];

// ==========================================
// DAILY PUZZLE SETTINGS
// ==========================================

const PUZZLE_START_DATE = "2026-12-31";
const TEST_PUZZLE = "Day 7";
const GAME_URL = "https://craniumteaser.github.io/Griddle/";

function getSydneyDateString() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Australia/Sydney",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date());

  const values = Object.fromEntries(parts.map(p => [p.type, p.value]));

  return `${values.year}-${values.month}-${values.day}`;
}

function getDailyPuzzle() {
  if (TEST_PUZZLE) {
    return puzzleBank.find(p => p.name === TEST_PUZZLE) || puzzleBank[0];
  }

  const start = new Date(`${PUZZLE_START_DATE}T00:00:00Z`);
  const today = new Date(`${getSydneyDateString()}T00:00:00Z`);
  const day = Math.max(0, Math.floor((today - start) / 86400000));

  return puzzleBank[Math.min(day, puzzleBank.length - 1)];
}

const puzzle = getDailyPuzzle();

// ==========================================
// SCORING SETTINGS
// ==========================================

const STARTING_SCORE = 1000;
const TIME_PENALTY_PER_SECOND = 0.25;
const INCORRECT_GUESS_PENALTY = 20;
const HINT_PENALTY = 40;

const scoreTiers = [
  {minimum: 950, name: "Grand Griddler"},
  {minimum: 900, name: "Gridmaster General"},
  {minimum: 800, name: "Gridmaster"},
  {minimum: 700, name: "Gridling"},
  {minimum: 550, name: "Griddy Geisha"},
  {minimum: 0, name: "Gridlocked"}
];

function calculateScore() {
  const timePenalty = elapsedSeconds * TIME_PENALTY_PER_SECOND;
  const mistakePenalty = incorrectGuesses * INCORRECT_GUESS_PENALTY;
  const hintPenalty = totalHints * HINT_PENALTY;

  const rawScore =
    STARTING_SCORE -
    timePenalty -
    mistakePenalty -
    hintPenalty;

  const finalScore = Math.max(0, Math.min(1000, Math.round(rawScore)));
  const tier = scoreTiers.find(item => finalScore >= item.minimum);

  return {
    score: finalScore,
    tier: tier.name,
    timePenalty: Math.round(timePenalty),
    mistakePenalty,
    hintPenalty
  };
}

// ==========================================
// LOCAL DICTIONARY
// ==========================================

const dictionaryWords = new Set();

let dictionaryReady = false;
let dictionaryLoadError = false;

async function loadDictionary() {
  try {
    const response = await fetch("./dictionary.txt");

    if (!response.ok) {
      throw new Error(`Dictionary returned ${response.status}`);
    }

    const text = await response.text();

    const words = text
      .replace(/^\uFEFF/, "")
      .split(/\r?\n/)
      .map(word => word.trim().toLowerCase())
      .filter(word => word && !word.startsWith("#"));

    words.forEach(word => dictionaryWords.add(word));

    if (dictionaryWords.size < 10000) {
      throw new Error(`Dictionary appears incomplete (${dictionaryWords.size} words loaded).`);
    }

    dictionaryReady = true;
    console.log(`Griddle dictionary loaded: ${dictionaryWords.size.toLocaleString()} words`);

  } catch (error) {
    console.error("Could not load Griddle dictionary:", error);
    dictionaryLoadError = true;
  }
}

const dictionaryExceptions = new Set([
  "pas de deux", "pointe shoes", "space suit",
  "concert hall", "jazz club", "scat singer",
  "honky-tonk", "turntables", "seismometer",
  "apiarist", "geologist", "ashfall", "surfboard",
  "skyscraper", "crescendo", "freestyle", "crooner",
  "soprano", "teller", "ledger", "wicket", "birdie",
  "goggles", "radiation", "pirouette", "forecaster",
  "barometer", "spotlight", "costume", "skipper",
  "harbour", "mason", "drafting table", "metronome",
  "pianist", "cosmonaut", "telescope", "observatory",
  "florist", "trowel", "compost", "paramedic",
  "scalpel", "diagnose", "sutures", "hydrogen",
  "concrete", "greenhouse", "sheet music"
]);

// ==========================================
// STATE
// ==========================================

let selectedCell = null;
let entryLetters = [];
let hintedPositions = new Set();

const completedCells = new Set();
const hintProgress = {};
const latestFeedback = {};

let totalGuesses = 0;
let incorrectGuesses = 0;
let totalHints = 0;

let elapsedSeconds = 0;
let timerInterval = null;
let timerStarted = false;
let gameFinished = false;

// ==========================================
// DOM ELEMENTS
// ==========================================

const grid = document.getElementById("game-grid");
const answerInput = document.getElementById("answer-input");
const entryTiles = document.getElementById("entry-tiles");
const selectedCellText = document.getElementById("selected-cell");
const feedback = document.getElementById("feedback");
const hintDisplay = document.getElementById("hint-display");

// ==========================================
// GENERAL HELPERS
// ==========================================

function cellKey(r, c) {
  return `${r}-${c}`;
}

function getMissingCell(r, c) {
  return puzzle.missingCells.find(x => x.row === r && x.column === c);
}

function getLetters(s) {
  return s.toUpperCase().replace(/[^A-Z]/g, "");
}

function formatTime(s) {
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

// ==========================================
// FREE STARTING LETTERS
// ==========================================

function getStartingLetterPosition(key, answerLength) {
  let hash = 0;
  const seed = `${puzzle.name}-${key}-griddle`;

  for (let i = 0; i < seed.length; i++) {
    hash = ((hash << 5) - hash) + seed.charCodeAt(i);
    hash |= 0;
  }

  return Math.abs(hash) % answerLength;
}

function getStartingLetterPositions(key) {
  const missing = puzzle.missingCells.find(
    cell => cellKey(cell.row, cell.column) === key
  );

  if (!missing) return [];

  const answer = getLetters(missing.accepted[0]);

  return [getStartingLetterPosition(key, answer.length)];
}

function getAllLockedPositions(key) {
  return new Set([
    ...getStartingLetterPositions(key),
    ...(hintProgress[key] || []),
    ...getConfirmedGreenPositions(key)
  ]);
}

// ==========================================
// TIMER
// ==========================================

function startTimer() {
  if (timerStarted || gameFinished) return;

  timerStarted = true;

  timerInterval = setInterval(() => {
    elapsedSeconds++;

    const timer = document.getElementById("timer");
    if (timer) timer.textContent = formatTime(elapsedSeconds);
  }, 1000);
}

// ==========================================
// INTRODUCTION SCREEN
// ==========================================

function beginGame() {
  document.getElementById("intro-screen").classList.add("hidden");
  document.getElementById("game-screen").classList.remove("hidden");
  answerInput.blur();
}

document.getElementById("start-button").addEventListener("click", beginGame);

// ==========================================
// ENTRY BOXES
// ==========================================

function getSelectedAnswer() {
  if (!selectedCell) return "";

  return getMissingCell(selectedCell.row, selectedCell.column).accepted[0];
}

function getConfirmedGreenPositions(key) {
  const previous = latestFeedback[key];

  if (!previous) return new Set();

  return new Set(
    previous.result
      .map((state, index) => state === "green" ? index : -1)
      .filter(index => index !== -1)
  );
}

function initialiseEntry() {
  const answer = getSelectedAnswer();
  const letters = getLetters(answer);
  const key = cellKey(selectedCell.row, selectedCell.column);

  entryLetters = Array(letters.length).fill("");

  hintedPositions = new Set([
    ...getStartingLetterPositions(key),
    ...(hintProgress[key] || [])
  ]);

  const confirmedGreens = getConfirmedGreenPositions(key);

  confirmedGreens.forEach(index => {
    entryLetters[index] = letters[index];
  });

  hintedPositions.forEach(index => {
    entryLetters[index] = letters[index];
  });

  answerInput.value = "";
  buildEntryTiles();
}

function buildEntryTiles() {
  entryTiles.innerHTML = "";

  if (!selectedCell) return;

  const answer = getSelectedAnswer();
  const words = answer.trim().split(/\s+/);

  let index = 0;

  words.forEach((word, wi) => {
    const group = document.createElement("div");
    group.className = "entry-word";

    for (let i = 0; i < getLetters(word).length; i++) {
      const tile = document.createElement("span");

      tile.className = "entry-tile";
      tile.dataset.index = index;

      group.appendChild(tile);
      index++;
    }

    entryTiles.appendChild(group);

    if (wi < words.length - 1) {
      const gap = document.createElement("span");
      gap.className = "entry-gap";
      entryTiles.appendChild(gap);
    }
  });

  syncEntryTiles();
}

function syncEntryTiles() {
  if (!selectedCell) return;

  const key = cellKey(selectedCell.row, selectedCell.column);
  const confirmedGreens = getConfirmedGreenPositions(key);

  entryTiles.querySelectorAll(".entry-tile").forEach(tile => {
    const index = Number(tile.dataset.index);
    const letter = entryLetters[index] || "";

    const isLockedGreen =
      hintedPositions.has(index) ||
      confirmedGreens.has(index);

    tile.className = "entry-tile";

    if (letter) {
      tile.textContent = letter;

      if (isLockedGreen) {
        tile.classList.add("hinted");
      } else {
        tile.classList.add("filled");
      }
    } else {
      tile.textContent = "";
    }
  });
}

function clearEntry() {
  entryLetters = [];
  hintedPositions.clear();
  answerInput.value = "";
  syncEntryTiles();
}

function addTypedCharacters(value) {
  const characters = value.toUpperCase().match(/[A-Z]/g) || [];

  for (const character of characters) {
    const key = cellKey(selectedCell.row, selectedCell.column);
    const confirmedGreens = getConfirmedGreenPositions(key);

    const emptyIndex = entryLetters.findIndex(
      (letter, index) =>
        !letter &&
        !hintedPositions.has(index) &&
        !confirmedGreens.has(index)
    );

    if (emptyIndex === -1) break;

    entryLetters[emptyIndex] = character;
  }

  syncEntryTiles();
}

answerInput.addEventListener("input", () => {
  if (!selectedCell) {
    answerInput.value = "";
    return;
  }

  addTypedCharacters(answerInput.value);
  answerInput.value = "";
});

// ==========================================
// KEYBOARD HANDLING
// ==========================================

// Handle Enter at document level during the capture phase.
// This prevents the browser's default Enter behaviour before
// other handlers can react to it or move the page.

document.addEventListener("keydown", event => {
  if (
    event.key !== "Enter" ||
    event.target !== answerInput
  ) {
    return;
  }

  event.preventDefault();
  event.stopPropagation();
  event.stopImmediatePropagation();

  const currentScroll = window.scrollY;

  submitAnswer();

  window.scrollTo(0, currentScroll);

  requestAnimationFrame(() => {
    window.scrollTo(0, currentScroll);
  });

  setTimeout(() => {
    window.scrollTo(0, currentScroll);
  }, 0);
}, true);

// Backspace handling remains on the answer input.

answerInput.addEventListener("keydown", event => {
  if (event.key === "Backspace") {
    event.preventDefault();

    if (!selectedCell) return;

    const key = cellKey(selectedCell.row, selectedCell.column);
    const confirmedGreens = getConfirmedGreenPositions(key);

    for (let i = entryLetters.length - 1; i >= 0; i--) {
      const locked =
        hintedPositions.has(i) ||
        confirmedGreens.has(i);

      if (entryLetters[i] && !locked) {
        entryLetters[i] = "";
        break;
      }
    }

    syncEntryTiles();
  }
});

document.getElementById("guess-entry").addEventListener("click", () => {
  answerInput.focus({preventScroll: true});
});

// ==========================================
// WORDLE TILES
// ==========================================

function createTile(letter, state, extraClass = "") {
  const tile = document.createElement("span");

  tile.className = `guess-tile ${state} ${extraClass}`.trim();
  tile.textContent = letter || "";

  return tile;
}

function createLetterDisplay(answer, letters, states, animate = false) {
  const wrap = document.createElement("div");
  wrap.className = "guess-display";

  const words = answer.trim().split(/\s+/);
  let index = 0;

  words.forEach(word => {
    const group = document.createElement("div");
    group.className = "guess-word";

    for (let j = 0; j < getLetters(word).length; j++, index++) {
      const tile = createTile(
        letters[index] || "",
        states[index] || "blank",
        animate ? "flip-tile" : ""
      );

      if (animate) tile.style.animationDelay = `${index * 65}ms`;

      group.appendChild(tile);
    }

    wrap.appendChild(group);
  });

  return wrap;
}

function createHintDisplay(answer, revealed) {
  const letters = getLetters(answer);

  return createLetterDisplay(
    answer,
    letters,
    letters.split("").map((_, i) =>
      revealed.includes(i) ? "green" : "blank"
    )
  );
}

function evaluateGuess(answer, guess) {
  const a = getLetters(answer);
  const g = getLetters(guess);

  const result = Array(g.length).fill("grey");
  const remaining = a.split("");

  for (let i = 0; i < g.length; i++) {
    if (g[i] === a[i]) {
      result[i] = "green";
      remaining[i] = null;
    }
  }

  for (let i = 0; i < g.length; i++) {
    if (result[i] !== "green") {
      const at = remaining.indexOf(g[i]);

      if (at !== -1) {
        result[i] = "yellow";
        remaining[at] = null;
      }
    }
  }

  return result;
}

// ==========================================
// TILE SIZING
// ==========================================

function fitGuessTiles(cell, answer) {
  const letters = getLetters(answer).length;
  const words = answer.trim().split(/\s+/).filter(Boolean).length;

  if (!letters || !words) return;

  const availableWidth = cell.clientWidth - 14;

  const letterGaps = Math.max(0, letters - words) * 2;
  const wordGaps = Math.max(0, words - 1) * 5;

  const totalGapWidth = letterGaps + wordGaps;

  const calculatedWidth =
    (availableWidth - totalGapWidth) / letters;

  // Keep tiles large enough to remain readable.
  // The wider grid provides more room for longer answers.
  const tileWidth = Math.max(
    10,
    Math.min(38, calculatedWidth)
  );

  cell.style.setProperty(
    "--guess-tile-size",
    `${tileWidth}px`
  );
}

// ==========================================
// GRID RENDERING
// ==========================================

function renderCellContent(cell, r, c) {
  const key = cellKey(r, c);
  const missing = Boolean(getMissingCell(r, c));

  if (completedCells.has(key)) {
    const answer = puzzle.answers[r][c];

    cell.className = "cell correct";

    cell.appendChild(
      createLetterDisplay(
        answer,
        getLetters(answer),
        Array(getLetters(answer).length).fill("green")
      )
    );

  } else if (missing) {
    cell.className = "cell missing";
    cell.dataset.selectable = "true";
    cell.dataset.cellKey = key;

    if (selectedCell?.row === r && selectedCell?.column === c) {
      cell.classList.add("selected");
    }

    const answer = getMissingCell(r, c).accepted[0];
    const answerLetters = getLetters(answer);

    const revealed = [
      ...getStartingLetterPositions(key),
      ...(hintProgress[key] || [])
    ];

    const saved = latestFeedback[key];

    if (saved) {
      const displayLetters = getLetters(saved.guess).split("");
      const displayStates = [...saved.result];

      revealed.forEach(index => {
        displayLetters[index] = answerLetters[index];
        displayStates[index] = "green";
      });

      cell.appendChild(
        createLetterDisplay(
          answer,
          displayLetters.join(""),
          displayStates
        )
      );

    } else {
      cell.appendChild(createHintDisplay(answer, revealed));
    }

  } else {
    cell.className = "cell";

    const span = document.createElement("span");
    span.className = "cell-answer";
    span.textContent = puzzle.answers[r][c];

    cell.appendChild(span);
  }
}

// ==========================================
// GRID TEXT SIZING
// ==========================================

function fitCellText(cell) {
  const text = cell.querySelector(".cell-answer");

  if (!text) return;

  // Start with a readable font size.
  // Reduce it for longer answers when necessary.
  let size = 16;

  text.style.fontSize = `${size}px`;

  while (
    (
      text.scrollWidth > cell.clientWidth - 12 ||
      text.scrollHeight > cell.clientHeight - 12
    ) &&
    size > 10
  ) {
    size -= 0.5;
    text.style.fontSize = `${size}px`;
  }
}

// ==========================================
// GRID RENDERING
// ==========================================

function renderGrid() {
  grid.innerHTML = "";

  const corner = document.createElement("div");
  corner.className = "cell header-cell corner-cell";

  const label = document.createElement("span");
  label.className = "timer-label";
  label.textContent = "TIME";

  const timer = document.createElement("span");
  timer.id = "timer";
  timer.textContent = formatTime(elapsedSeconds);

  corner.append(label, timer);
  grid.appendChild(corner);

  puzzle.columns.forEach(title => {
    const el = document.createElement("div");
    el.className = "cell header-cell";
    el.textContent = title;
    grid.appendChild(el);
  });

  puzzle.rows.forEach((theme, r) => {
    const head = document.createElement("div");
    head.className = "cell header-cell";
    head.textContent = theme;
    grid.appendChild(head);

    puzzle.columns.forEach((_, c) => {
      const cell = document.createElement("div");

      renderCellContent(cell, r, c);

      cell.classList.add(
        "grid-square",
        (r + c) % 2 === 0 ? "square-shade-a" : "square-shade-b"
      );

      grid.appendChild(cell);

      fitGuessTiles(cell, puzzle.answers[r][c]);

      if (!getMissingCell(r, c) || completedCells.has(cellKey(r, c))) {
        fitCellText(cell);
      }
    });
  });
}

// ==========================================
// GRID SELECTION
// ==========================================

grid.addEventListener("click", event => {
  const cell = event.target.closest(".cell");

  if (!cell || !grid.contains(cell)) return;
  if (cell.dataset.selectable !== "true") return;

  const [row, column] = cell.dataset.cellKey.split("-").map(Number);

  selectCell(row, column);
});

function selectCell(row, column) {
  if (gameFinished || completedCells.has(cellKey(row, column))) return;

  // Record the current page position before rebuilding the grid.
  const currentScrollX = window.scrollX;
  const currentScrollY = window.scrollY;

  startTimer();

  selectedCell = {row, column};

  selectedCellText.textContent = `${puzzle.rows[row]} × ${puzzle.columns[column]}`;

  feedback.textContent = "";
  hintDisplay.textContent = "";

  initialiseEntry();
  showCurrentHint();
  renderGrid();

  // Focus without allowing the browser to scroll to the input.
  answerInput.focus({preventScroll: true});

  // Restore the original page position after the browser has
  // completed the grid update and focus operation.
  window.scrollTo(currentScrollX, currentScrollY);

  requestAnimationFrame(() => {
    window.scrollTo(currentScrollX, currentScrollY);
  });
}

// ==========================================
// HINTS
// ==========================================

function showCurrentHint() {
  if (!selectedCell) return;

  const key = cellKey(selectedCell.row, selectedCell.column);
  const revealed = hintProgress[key] || [];

  hintDisplay.textContent = revealed.length
    ? `${revealed.length} additional hint letter${revealed.length === 1 ? "" : "s"} revealed`
    : "One free starting letter provided";
}

function useHint() {
  if (gameFinished) return;

  if (!selectedCell) {
    feedback.textContent = "Select a missing square first.";
    feedback.style.color = "#b33a3a";
    return;
  }

  const {row, column} = selectedCell;
  const key = cellKey(row, column);

  const answer = getMissingCell(row, column).accepted[0];
  const letters = getLetters(answer);

  hintProgress[key] ??= [];

  const lockedPositions = getAllLockedPositions(key);

  const remaining = letters.split("").map((_, i) => i).filter(i => {
    return !lockedPositions.has(i);
  });

  if (!remaining.length) {
    feedback.textContent = "All remaining letters have already been revealed or confirmed.";
    feedback.style.color = "#2859a8";
    return;
  }

  const position = remaining[Math.floor(Math.random() * remaining.length)];

  hintProgress[key].push(position);
  hintedPositions.add(position);
  entryLetters[position] = letters[position];

  totalHints++;
  document.getElementById("hints-used").textContent = totalHints;

  syncEntryTiles();
  renderGrid();
  showCurrentHint();

  feedback.textContent = "An additional letter has been revealed.";
  feedback.style.color = "#238f83";

  answerInput.focus({preventScroll: true});
}

// ==========================================
// DICTIONARY VALIDATION
// ==========================================

function isValidGuess(guess, acceptedAnswers) {
  const normal = guess.trim().toLowerCase().replace(/[’]/g, "'");

  if (
    acceptedAnswers.some(answer => answer.toLowerCase() === normal) ||
    dictionaryExceptions.has(normal)
  ) {
    return true;
  }

  const words = normal.split(/[\s-]+/).filter(Boolean);

  if (!words.length) return false;

  return words.every(word => dictionaryWords.has(word));
}

// ==========================================
// SUBMIT ANSWER
// ==========================================

function submitAnswer() {
  if (gameFinished || submitAnswer.busy) return;

  if (!selectedCell) {
    feedback.textContent = "Select a missing square first.";
    feedback.style.color = "#b33a3a";
    return;
  }

  const guessLetters = entryLetters.join("");

  if (!guessLetters) {
    feedback.textContent = "Enter an answer first.";
    feedback.style.color = "#b33a3a";
    return;
  }

  const {row, column} = selectedCell;
  const key = cellKey(row, column);

  const solution = getMissingCell(row, column);
  const correct = solution.accepted[0];
  const answerLetters = getLetters(correct);

  if (guessLetters.length !== answerLetters.length) {
    feedback.textContent = `Your guess needs ${answerLetters.length} letters.`;
    feedback.style.color = "#b33a3a";
    return;
  }

  if (!dictionaryReady) {
    feedback.textContent = dictionaryLoadError
      ? "The dictionary couldn't load. Please refresh the game."
      : "Loading the dictionary. Please try again in a moment.";

    feedback.style.color = "#b33a3a";
    return;
  }

  const guess = guessLetters;

  const wordLengths = correct.trim().split(/\s+/).map(
    word => getLetters(word).length
  );

  let offset = 0;

  const formattedGuess = wordLengths.map(length => {
    const word = guess.slice(offset, offset + length);
    offset += length;
    return word;
  }).join(" ");

  if (!isValidGuess(formattedGuess, solution.accepted)) {
    feedback.textContent = "That doesn't appear in the English dictionary. Try another word.";
    feedback.style.color = "#b33a3a";
    return;
  }

  totalGuesses++;

  if (solution.accepted.some(answer => getLetters(answer) === guess)) {
    completedCells.add(key);
    selectedCell = null;

    selectedCellText.textContent = "Correct! Select the next square.";

    clearEntry();
    hintDisplay.textContent = "";

    feedback.textContent = "Correct!";
    feedback.style.color = "#238f83";

    renderGrid();

    const el = grid.querySelector(`[data-cell-key="${key}"]`);

    if (el) {
      el.classList.remove("correct-pop");
      void el.offsetWidth;
      el.classList.add("correct-pop");
    }

    if (completedCells.size === puzzle.missingCells.length) {
      setTimeout(finishPuzzle, 500);
    }

  } else {
    incorrectGuesses++;

    document.getElementById("incorrect-guesses").textContent = incorrectGuesses;

    latestFeedback[key] = {
      guess: formattedGuess,
      result: evaluateGuess(correct, guess)
    };

    initialiseEntry();
    renderGrid();

    const tiles = grid
      .querySelector(`[data-cell-key="${key}"]`)
      ?.querySelectorAll(".guess-tile");

    tiles?.forEach((tile, i) => {
      tile.classList.add("flip-tile");
      tile.style.animationDelay = `${i * 65}ms`;
    });

    feedback.textContent = "Not quite. Try another word.";
    feedback.style.color = "#b33a3a";
  }
}

// ==========================================
// STREAK AND COMPLETION
// ==========================================

function getDailyStreak() {
  const today = getSydneyDateString();

  const yesterdayDate = new Date(`${today}T00:00:00Z`);
  yesterdayDate.setUTCDate(yesterdayDate.getUTCDate() - 1);

  const yesterday = yesterdayDate.toISOString().slice(0, 10);

  const last = localStorage.getItem("griddleLastCompleted");
  let streak = Number(localStorage.getItem("griddleStreak")) || 0;

  if (last === today) return streak;

  if (last === yesterday) {
    streak++;
  } else {
    streak = 1;
  }

  localStorage.setItem("griddleStreak", streak);
  localStorage.setItem("griddleLastCompleted", today);

  return streak;
}

// ==========================================
// SHARE RESULT
// ==========================================

function createShareText(scoreData) {
  return [
    `GRIDDLE — ${puzzle.name.toUpperCase()}`,
    "",
    scoreData.tier.toUpperCase(),
    `${scoreData.score} / 1,000 POINTS`,
    "",
    `⏱ ${formatTime(elapsedSeconds)}`,
    `❌ ${incorrectGuesses} incorrect guesses`,
    `💡 ${totalHints} hints`,
    "",
    "Can you beat my score?",
    GAME_URL
  ].join("\n");
}

async function shareResult() {
  const scoreData = calculateScore();
  const shareText = createShareText(scoreData);
  const shareFeedback = document.getElementById("share-feedback");

  shareFeedback.textContent = "";

  if (navigator.share) {
    try {
      await navigator.share({
        title: "My Griddle result",
        text: shareText,
        url: GAME_URL
      });

      shareFeedback.textContent = "Ready to share!";

    } catch (error) {
      if (error.name !== "AbortError") {
        shareFeedback.textContent = "Sharing wasn't available. Try copying instead.";
      }
    }

    return;
  }

  try {
    await navigator.clipboard.writeText(shareText);
    shareFeedback.textContent = "Result copied! Ready to paste and share.";

  } catch (error) {
    shareFeedback.textContent = "Couldn't copy automatically. Please try again.";
  }
}

// ==========================================
// FINISH PUZZLE
// ==========================================

function finishPuzzle() {
  if (gameFinished) return;

  gameFinished = true;
  clearInterval(timerInterval);

  const streak = getDailyStreak();
  const scoreData = calculateScore();

  document.getElementById("final-time").textContent = formatTime(elapsedSeconds);
  document.getElementById("final-guesses").textContent = totalGuesses;
  document.getElementById("final-incorrect").textContent = incorrectGuesses;
  document.getElementById("final-hints").textContent = totalHints;

  document.getElementById("streak").textContent =
    `${streak} ${streak === 1 ? "day" : "days"}`;

  document.getElementById("final-tier").textContent =
    scoreData.tier.toUpperCase();

  document.getElementById("final-score").textContent =
    scoreData.score;

  document.getElementById("time-penalty").textContent =
    `−${scoreData.timePenalty}`;

  document.getElementById("mistake-penalty").textContent =
    `−${scoreData.mistakePenalty}`;

  document.getElementById("hint-penalty").textContent =
    `−${scoreData.hintPenalty}`;

  document.getElementById("victory-message").textContent =
    totalHints === 0 && incorrectGuesses === 0
      ? "Perfect grid. No mistakes, no hints!"
      : totalHints === 0
        ? "Brilliant work. Not a single hint needed!"
        : "Another day, another grid conquered.";

  document.getElementById("game-screen").classList.add("hidden");

  const screen = document.getElementById("victory-screen");

  screen.classList.remove("hidden");
  screen.classList.remove("victory-enter");

  void screen.offsetWidth;

  screen.classList.add("victory-enter");
}

// ==========================================
// INITIALISATION
// ==========================================

document.getElementById("submit-answer").addEventListener("click", submitAnswer);
document.getElementById("hint-button").addEventListener("click", useHint);
document.getElementById("share-button").addEventListener("click", shareResult);

renderGrid();
loadDictionary();
