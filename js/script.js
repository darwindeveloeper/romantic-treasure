// ==============================
// CONFIGURACIÓN
// ==============================

const VIDEO_DRIVE_URL =
  "https://drive.google.com/file/d/1JkHPfVsg94BL2thY2GKWAt8cYqOn6vAG/view?usp=sharing";

// Coloca entre las comillas el enlace
// de tu video de Google Drive.

// ==============================
// CAMBIAR DE ESCENARIO
// ==============================

function showScene(sceneId) {
  document.querySelectorAll(".scene").forEach((scene) => {
    scene.classList.remove("active");
  });

  const nextScene = document.getElementById(sceneId);

  nextScene.classList.add("active");

  window.scrollTo(0, 0);

  const heading = nextScene.querySelector("h1, h2");

  if (heading) {
    heading.setAttribute("tabindex", "-1");
    heading.focus({ preventScroll: true });
  }
}

// ==============================
// CORAZONES Y DESTELLOS
// ==============================

function createParticles() {
  const container = document.getElementById("particles");

  const symbols = ["♡", "♥", "✦", "·"];

  for (let i = 0; i < 30; i++) {
    const particle = document.createElement("span");

    particle.classList.add("particle");

    particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];

    particle.style.left = Math.random() * 100 + "%";

    particle.style.fontSize = 8 + Math.random() * 18 + "px";

    particle.style.animationDuration = 8 + Math.random() * 12 + "s";

    particle.style.animationDelay = -Math.random() * 20 + "s";

    container.appendChild(particle);
  }
}

// ==============================
// VIDEO DE GOOGLE DRIVE
// ==============================

function loadVideo() {
  if (!VIDEO_DRIVE_URL.trim()) {
    return;
  }

  try {
    const url = new URL(VIDEO_DRIVE_URL);

    if (url.hostname !== "drive.google.com") {
      return;
    }

    const match = url.pathname.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);

    const id = match ? match[1] : url.searchParams.get("id");

    if (id && /^[a-zA-Z0-9_-]+$/.test(id)) {
      const video = document.getElementById("secretVideo");

      video.src = `https://drive.google.com/file/d/${id}/preview`;

      video.hidden = false;

      document.getElementById("videoPlaceholder").hidden = true;
    }
  } catch (error) {
    console.error("Enlace de video inválido:", error);
  }
}

// ==============================
// EVENTOS DE LOS BOTONES
// ==============================

document.getElementById("startBtn").addEventListener("click", () => {
  loadVideo();

  showScene("videoScene");
});

document.getElementById("continueBtn").addEventListener("click", () => {
  const video = document.getElementById("secretVideo");

  video.removeAttribute("src");

  showScene("missionScene");
});

// ==============================
// INICIAR ANIMACIONES
// ==============================

createParticles();

// ==============================
// MISIÓN 01: LA CARTA PERDIDA
// ==============================

const secretObjects = document.querySelectorAll(".secret-object");

const missionFeedback = document.getElementById("missionFeedback");

const loveLetter = document.getElementById("loveLetter");

const missionReward = document.getElementById("missionReward");

let missionOneCompleted = false;

// MENSAJES PERSONALIZADOS

const romanticMessages = {
  moon: "Te regalaría la luna si pudiera, pero el secreto está más cerca.",

  key: "Tú ya tienes la llave de mi corazón, pero aquí no está la carta.",

  butterfly:
    "Así son las mariposas que siento cuando estoy contigo. Sigue buscando.",

  diamond: "Ni todos los diamantes del mundo podrían compararse contigo.",

  candle: "Tú iluminas mi vida mucho más que esta pequeña vela.",
};

// DETECTAR LOS CLICS

secretObjects.forEach((object) => {
  object.addEventListener("click", () => {
    if (missionOneCompleted) {
      return;
    }

    const selectedObject = object.dataset.object;

    if (selectedObject === "rose") {
      missionOneCompleted = true;

      object.classList.add("correct");

      missionFeedback.textContent =
        "¡Lo encontraste, mi amor! Esta carta siempre estuvo esperando por ti. ♡";

      loveLetter.hidden = false;

      missionReward.hidden = false;

      secretObjects.forEach((item) => {
        item.disabled = true;
      });

      loveLetter.querySelector("h3").focus({ preventScroll: true });

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      loveLetter.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "center",
      });
    } else {
      missionFeedback.textContent = romanticMessages[selectedObject];

      object.classList.remove("incorrect");

      void object.offsetWidth;

      object.classList.add("incorrect");
    }
  });
});

// CONTINUAR A LA MISIÓN 02

document.getElementById("nextMissionBtn").addEventListener("click", () => {
  showScene("riddleScene");
});

// ==============================
// MISIÓN 02: ACERTIJO DEL CORAZÓN
// ==============================

const riddleWords = [
  {
    word: "TE",
    letters: ["A", "E", "T", "M"],
    clue: "Soy dos letras que convierten un «amo» en una declaración dedicada a ti.",
  },

  {
    word: "ELIJO",
    letters: ["J", "A", "L", "O", "E", "I"],
    clue: "Entre millones de personas, existe una decisión que volvería a tomar cada día. Yo te...",
  },

  {
    word: "SIEMPRE",
    letters: ["R", "E", "S", "P", "M", "E", "I"],
    clue: "No soy solamente hoy, ni mañana. Soy todos los días que están por venir.",
  },
];

let currentRiddle = 0;
let selectedLetters = [];

const riddleClue = document.getElementById("riddleClue");

const riddleCounter = document.getElementById("riddleCounter");

const wordSlots = document.getElementById("wordSlots");

const riddleLetters = document.getElementById("riddleLetters");

const riddleFeedback = document.getElementById("riddleFeedback");

const clearWordBtn = document.getElementById("clearWordBtn");

const checkWordBtn = document.getElementById("checkWordBtn");

// ==============================
// CARGAR ACERTIJO
// ==============================

function loadRiddle() {
  const puzzle = riddleWords[currentRiddle];

  selectedLetters = [];

  riddleClue.textContent = puzzle.clue;

  riddleCounter.textContent = `Palabra ${currentRiddle + 1} de ${riddleWords.length}`;

  riddleFeedback.textContent = "";

  riddleLetters.replaceChildren();

  puzzle.letters.forEach((letter, index) => {
    const button = document.createElement("button");

    button.classList.add("letter-tile");

    button.textContent = letter;

    button.addEventListener("click", () => {
      if (
        !selectedLetters.includes(index) &&
        selectedLetters.length < puzzle.word.length
      ) {
        selectedLetters.push(index);

        riddleFeedback.textContent = "";

        renderWordSlots();
      }
    });

    riddleLetters.appendChild(button);
  });

  renderWordSlots();
}

// ==============================
// MOSTRAR LETRAS SELECCIONADAS
// ==============================

function renderWordSlots() {
  const puzzle = riddleWords[currentRiddle];

  wordSlots.replaceChildren();

  for (let i = 0; i < puzzle.word.length; i++) {
    const slot = document.createElement("div");

    slot.classList.add("word-slot");

    if (i < selectedLetters.length) {
      slot.textContent = puzzle.letters[selectedLetters[i]];

      slot.classList.add("filled");
    } else {
      slot.textContent = "–";
    }

    wordSlots.appendChild(slot);
  }

  riddleLetters.querySelectorAll("button").forEach((button, index) => {
    button.disabled =
      selectedLetters.includes(index) ||
      selectedLetters.length === puzzle.word.length;
  });

  checkWordBtn.disabled = selectedLetters.length !== puzzle.word.length;

  clearWordBtn.disabled = selectedLetters.length === 0;
}

// ==============================
// BORRAR RESPUESTA
// ==============================

clearWordBtn.addEventListener("click", () => {
  selectedLetters = [];

  riddleFeedback.textContent = "";

  renderWordSlots();
});

// ==============================
// COMPROBAR PALABRA
// ==============================

checkWordBtn.addEventListener("click", () => {
  const puzzle = riddleWords[currentRiddle];

  const answer = selectedLetters.map((index) => puzzle.letters[index]).join("");

  if (answer === puzzle.word) {
    const phraseSlots = document.querySelectorAll("#secretPhrase span");

    phraseSlots[currentRiddle].textContent = puzzle.word;

    phraseSlots[currentRiddle].classList.add("unlocked");

    currentRiddle++;

    if (currentRiddle === riddleWords.length) {
      completeRiddleMission();
    } else {
      loadRiddle();

      riddleFeedback.textContent =
        "¡Excelente, mi amor! Una palabra más descubierta. ♡";
    }
  } else {
    selectedLetters = [];

    renderWordSlots();

    riddleFeedback.textContent =
      "Casi, mi amor. Lee nuevamente la pista. ¡Tú puedes!";
  }
});

// ==============================
// COMPLETAR SEGUNDA MISIÓN
// ==============================

function completeRiddleMission() {
  document.getElementById("riddlePuzzle").hidden = true;

  const reward = document.getElementById("riddleReward");

  reward.hidden = false;

  reward.querySelector("h3").focus({ preventScroll: true });

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  reward.scrollIntoView({
    behavior: reducedMotion ? "auto" : "smooth",
    block: "center",
  });
}

// ==============================
// PASAR A LA MISIÓN 03
// ==============================

document.getElementById("nextHeartMission").addEventListener("click", () => {
  showScene("heartScene");
});

// INICIAR ACERTIJO

loadRiddle();

// ==============================
// MISIÓN 03: ATRAPA MI CORAZÓN
// ==============================

const heartReasons = [
  "Porque amo tu sonrisa y la forma en que ilumina mis días.",

  "Porque contigo puedo ser yo mismo, sin miedo a nada.",

  "Porque haces especiales hasta los momentos más sencillos.",

  "Porque escuchar tu voz siempre alegra mi corazón.",

  "Porque incluso en la distancia, te siento cerca de mí.",

  "Porque quiero compartir contigo todos los sueños que nos faltan por cumplir.",

  "Porque eres tú, y no necesito ninguna otra razón para amarte.",
];

let heartsCaught = 0;
let heartPlaying = false;
let heartMoveTimer = null;

const heartBoard = document.getElementById("heartBoard");

const heartTarget = document.getElementById("heartTarget");

const heartCounter = document.getElementById("heartCounter");

const heartProgressFill = document.getElementById("heartProgressFill");

const heartFeedback = document.getElementById("heartFeedback");

const heartReward = document.getElementById("heartReward");

const startHeartGameBtn = document.getElementById("startHeartGameBtn");

const heartBoardMessage = document.getElementById("heartBoardMessage");

const heartReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
);

// ==============================
// MOVER EL CORAZÓN
// ==============================

function moveHeart() {
  if (!heartPlaying) {
    return;
  }

  const margin = 12;

  const maxX = Math.max(
    0,
    heartBoard.clientWidth - heartTarget.offsetWidth - margin * 2,
  );

  const maxY = Math.max(
    0,
    heartBoard.clientHeight - heartTarget.offsetHeight - margin * 2,
  );

  const x = margin + Math.random() * maxX;

  const y = margin + Math.random() * maxY;

  heartTarget.style.left = `${x}px`;

  heartTarget.style.top = `${y}px`;
}

// ==============================
// MOVIMIENTO AUTOMÁTICO
// ==============================

function scheduleHeartMovement() {
  clearTimeout(heartMoveTimer);

  if (heartPlaying && !heartReducedMotion.matches) {
    heartMoveTimer = setTimeout(() => {
      moveHeart();

      scheduleHeartMovement();
    }, 2200);
  }
}

// ==============================
// CREAR DESTELLOS
// ==============================

function createHeartBurst() {
  if (heartReducedMotion.matches) {
    return;
  }

  const centerX = heartTarget.offsetLeft + heartTarget.offsetWidth / 2;

  const centerY = heartTarget.offsetTop + heartTarget.offsetHeight / 2;

  for (let i = 0; i < 8; i++) {
    const particle = document.createElement("span");

    particle.classList.add("heart-burst");

    particle.textContent = "♥";

    particle.style.left = `${centerX}px`;

    particle.style.top = `${centerY}px`;

    const angle = ((Math.PI * 2) / 8) * i;

    const distance = 35 + Math.random() * 40;

    particle.style.setProperty("--burst-x", `${Math.cos(angle) * distance}px`);

    particle.style.setProperty("--burst-y", `${Math.sin(angle) * distance}px`);

    heartBoard.appendChild(particle);

    setTimeout(() => {
      particle.remove();
    }, 750);
  }
}

// ==============================
// INICIAR MINIJUEGO
// ==============================

startHeartGameBtn.addEventListener("click", () => {
  if (heartPlaying) {
    return;
  }

  heartPlaying = true;

  heartsCaught = 0;

  heartCounter.textContent = "0 / 7";

  heartProgressFill.style.width = "0%";

  heartBoardMessage.hidden = true;

  startHeartGameBtn.hidden = true;

  heartTarget.hidden = false;

  heartFeedback.textContent = "¡Atrápame, mi amor! 💗";

  moveHeart();

  scheduleHeartMovement();

  heartTarget.focus({ preventScroll: true });

  heartBoard.scrollIntoView({
    behavior: heartReducedMotion.matches ? "auto" : "smooth",
    block: "center",
  });
});

// ==============================
// ATRAPAR CORAZONES
// ==============================

heartTarget.addEventListener("click", () => {
  if (!heartPlaying) {
    return;
  }

  createHeartBurst();

  heartFeedback.textContent = heartReasons[heartsCaught];

  heartsCaught++;

  heartCounter.textContent = `${heartsCaught} / ${heartReasons.length}`;

  heartProgressFill.style.width = `${(heartsCaught / heartReasons.length) * 100}%`;

  if (heartsCaught >= heartReasons.length) {
    completeHeartMission();
  } else {
    moveHeart();

    scheduleHeartMovement();
  }
});

// ==============================
// COMPLETAR TERCERA MISIÓN
// ==============================

function completeHeartMission() {
  heartPlaying = false;

  clearTimeout(heartMoveTimer);

  heartTarget.hidden = true;

  heartBoard.hidden = true;

  heartReward.hidden = false;

  heartReward.querySelector("h3").focus({ preventScroll: true });

  heartReward.scrollIntoView({
    behavior: heartReducedMotion.matches ? "auto" : "smooth",
    block: "center",
  });
}

// AJUSTAR POSICIÓN SI CAMBIA LA PANTALLA

window.addEventListener("resize", () => {
  if (heartPlaying) {
    moveHeart();
  }
});

// ==============================
// CONTINUAR A LA MISIÓN 04
// ==============================

document.getElementById("nextCodeMission").addEventListener("click", () => {
  showScene("codeScene");
});

// ==============================
// MISIÓN 04: EL CÓDIGO SECRETO
// ==============================

const SECRET_CODE = "6374";

const secretCodeForm = document.getElementById("secretCodeForm");

const secretCodeInput = document.getElementById("secretCodeInput");

const unlockCodeBtn = document.getElementById("unlockCodeBtn");

const codeFeedback = document.getElementById("codeFeedback");

const codeReward = document.getElementById("codeReward");

let codeMissionCompleted = false;

// ==============================
// ACTUALIZAR ENTRADA NUMÉRICA
// ==============================

function updateSecretCode() {
  secretCodeInput.value = secretCodeInput.value
    .replace(/[^0-9]/g, "")
    .slice(0, 4);

  unlockCodeBtn.disabled = secretCodeInput.value.length !== 4;

  secretCodeInput.classList.remove("invalid-code");

  codeFeedback.textContent = "";
}

secretCodeInput.addEventListener("input", updateSecretCode);

// ==============================
// TECLADO INTERACTIVO
// ==============================

document.querySelectorAll(".code-keypad button").forEach((button) => {
  button.addEventListener("click", () => {
    const digit = button.dataset.digit;

    const action = button.dataset.action;

    if (digit !== undefined && secretCodeInput.value.length < 4) {
      secretCodeInput.value += digit;
    }

    if (action === "clear") {
      secretCodeInput.value = "";
    }

    if (action === "back") {
      secretCodeInput.value = secretCodeInput.value.slice(0, -1);
    }

    updateSecretCode();
  });
});

// ==============================
// VALIDAR CONTRASEÑA
// ==============================

secretCodeForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (codeMissionCompleted) {
    return;
  }

  if (secretCodeInput.value === SECRET_CODE) {
    codeMissionCompleted = true;

    completeCodeMission();
  } else {
    codeFeedback.textContent =
      "Casi, mi amor. Recuerda nuestras aventuras e inténtalo nuevamente. ♡";

    secretCodeInput.value = "";

    unlockCodeBtn.disabled = true;

    secretCodeInput.classList.remove("invalid-code");

    void secretCodeInput.offsetWidth;

    secretCodeInput.classList.add("invalid-code");
  }
});

// ==============================
// DESBLOQUEAR ÚLTIMO FRAGMENTO
// ==============================

function completeCodeMission() {
  secretCodeForm.hidden = true;

  codeReward.hidden = false;

  codeReward.querySelector("h3").focus({ preventScroll: true });

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  codeReward.scrollIntoView({
    behavior: reducedMotion ? "auto" : "smooth",
    block: "center",
  });
}

// ==============================
// ACCEDER AL GRAN TESORO
// ==============================

document.getElementById("openFinalTreasure").addEventListener("click", () => {
  showScene("treasureScene");
});

// ==============================
// EL GRAN TESORO FINAL
// ==============================

const treasureChestBtn = document.getElementById("treasureChestBtn");

const finalMessage = document.getElementById("finalMessage");

const chestInstruction = document.getElementById("chestInstruction");

const celebration = document.getElementById("celebration");

let treasureOpened = false;

// ==============================
// LLUVIA DE CORAZONES Y DESTELLOS
// ==============================

function startTreasureCelebration() {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (reducedMotion) {
    return;
  }

  const symbols = ["♥", "♡", "✦", "✧"];

  const colors = ["#ff759b", "#ffc2d4", "#e9c78c", "#fff4e7"];

  for (let i = 0; i < 65; i++) {
    const piece = document.createElement("span");

    piece.classList.add("celebration-piece");

    piece.textContent = symbols[Math.floor(Math.random() * symbols.length)];

    piece.style.color = colors[Math.floor(Math.random() * colors.length)];

    piece.style.left = Math.random() * 100 + "%";

    piece.style.fontSize = 12 + Math.random() * 24 + "px";

    piece.style.animationDuration = 3 + Math.random() * 4 + "s";

    piece.style.animationDelay = Math.random() * 2 + "s";

    piece.style.setProperty("--drift", `${Math.random() * 200 - 100}px`);

    celebration.appendChild(piece);

    setTimeout(() => {
      piece.remove();
    }, 9500);
  }
}

// ==============================
// ABRIR EL COFRE
// ==============================

treasureChestBtn.addEventListener("click", () => {
  if (treasureOpened) {
    return;
  }

  treasureOpened = true;

  treasureChestBtn.classList.add("open");

  treasureChestBtn.disabled = true;

  chestInstruction.textContent = "✦ Tesoro descubierto ✦";

  startTreasureCelebration();

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  setTimeout(
    () => {
      finalMessage.hidden = false;

      treasureChestBtn.setAttribute("aria-expanded", "true");

      finalMessage.querySelector("h3").focus({ preventScroll: true });

      finalMessage.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "nearest",
      });
    },
    reducedMotion ? 0 : 1200,
  );
});

// ==============================
// VOLVER A COMENZAR
// ==============================

document.getElementById("restartAdventure").addEventListener("click", () => {
  window.location.reload();
});
