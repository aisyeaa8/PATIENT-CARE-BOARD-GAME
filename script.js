const correctSound = new Audio("correct.mp3");
const wrongSound = new Audio("wrong.mp3");
const winSound = new Audio("win.mp3");


const boardSize = 20;
let players = [];
let currentPlayer = 0;
let diceValue = 0;
let usedQuestions = [];

const colors = ["red", "blue", "green", "purple"];
const playerConfigs = [
  { emoji: "🧑", color: "#2ecc71", label: "P1" },
  { emoji: "👩‍⚕️", color: "#3498db", label: "P2" },
  { emoji: "🧑",   color: "#f1c40f", label: "P3" },
  { emoji: "👩",   color: "#e74c3c", label: "P4" }
];

/* =======================
   QUESTION BANK (FULL)
======================= */
const questions = [
  {
    q: "Which of the following is included in assessing a patient’s general condition?",
    options: ["Blood type", "Posture and movement", "CT scan result"],
    answer: 1
  },
  {
    q: "What should be checked when assessing an IV line?",
    options: ["Patient’s age", "IV site dressing condition", "Patient’s religion"],
    answer: 1
  },
  {
    q: "Which skin colour change indicates jaundice?",
    options: ["Red", "Pale", "Yellow"],
    answer: 2
  },
  {
    q: "A fracture bedpan is used for:",
    options: ["Patients with spinal or hip fractures", "All female patients", "Children under 5"],
    answer: 0
  },
  {
    q: "What is the priority when patients need to urinate during imaging procedures?",
    options: ["Ask them to hold it", "Delay the exam", "Provide bedpan/urinal"],
    answer: 2
  },
  {
    q: "When removing clothing from a patient with an arm injury, remove clothing from the:",
    options: ["Injured side first", "Uninjured side first", "Both at same time"],
    answer: 1
  },
  {
    q: "Fever (pyrexia) is temperature:",
    options: ["Above 38°C", "Exactly 37°C", "Below 35°C"],
    answer: 0
  },
  {
    q: "Blood pressure is highest in the:",
    options: ["Veins", "Arteries", "Aorta"],
    answer: 2
  },
  {
    q: "Before measuring BP, patient should:",
    options: ["Exercise", "Sit quietly for 5 minutes", "Drink coffee"],
    answer: 1
  },
  {
    q: "Normal oxygen saturation for healthy individuals is:",
    options: ["70–80%", "97–99%", "93–95%"],
    answer: 1
  },
  {
    q: "What is the first step in patient care?",
    options: ["Diagnosis", "Assessment", "Treatment", "Consultation"],
    answer: 1
  },
  {
    q: "Which of the following is a sign of infection?",
    options: ["Fever", "Cold", "Stomach ache", "Cough"],
    answer: 0
  },
  {
    q: "Which vitals are important for assessing a patient’s condition?",
    options: ["Blood Pressure", "Heart Rate", "Temperature", "All of the above"],
    answer: 3
  },
  {
    q: "What should you do before giving medication to a patient?",
    options: ["Wash your hands", "Ask for allergies", "Check dosage", "All of the above"],
    answer: 3
  },
  {
    q: "What is the normal body temperature for a human?",
    options: ["40°C", "37°C", "31C", "42°C"],
    answer: 1
  },
  {

    q: "Patient assessment can be done when:",
    options: ["Patient is asleep only","Patient comes for radiographic examination","Only during emergencies"],
    answer: 1
  },
  {
    q: "Normal skin colour is best described as:",
    options: ["Dependent on genetic background","Always pale","Always pink"],
    answer: 0
  },
  {
    q: "Skin lesions should be assessed using:",
    options: ["Bare hands","Gloves and flashlight","Thermometer"],
    answer: 1
  },
  {
    q: "Physiological needs include all EXCEPT:",
    options: ["Air","Water","Education"],
    answer: 2
  },
  {
    q: "Essential patient needs mainly focus on:",
    options: ["Comfort","Life-saving measures","Social interaction"],
    answer: 1
  },
  {
    q: "Which is a protective need?",
    options: ["Exercise","Oxygen therapy","Safety and security"],
    answer: 2
  },
  {
    q: "Patients are allowed to worship according to their:",
    options: ["Doctor’s decision","Hospital policy only","Personal beliefs"],
    answer: 2
  },
  {
    q: "A full bladder may cause:",
    options: ["Difficulty remaining still","Improved imaging","Better cooperation"],
    answer: 0
  },
  {
    q: "Casts are mainly used to:",
    options: ["Reduce pain","Improve circulation","Immobilize bones and joints"],
    answer: 2
  },
  {
    q: "When helping patients dress, radiographers should:",
    options: ["Leave without explanation","Explain gown orientation","Rush the patient"],
    answer: 1
  },
  {
    q: "Vital signs indicate:",
    options: ["Mental health","Physical functioning","Social well-being"],
    answer: 1
  },
  {
    q: "Vital signs should be monitored when a patient reports:",
    options: ["Hunger","Dizziness or shortness of breath","Boredom"],
    answer: 1
  },
  {
    q: "Skin temperature is usually measured using:",
    options: ["Glass thermometer","Chemical strip","Mercury thermometer"],
    answer: 1
  },
  {
    q: "Patients should NOT be told you are counting their respiration because:",
    options: ["They may alter breathing pattern","It is unethical","It causes anxiety"],
    answer: 0
  }

];


/* SHUFFLE QUESTIONS */
questions.sort(() => Math.random() - 0.5);

/* =======================
   GAME LOGIC
======================= */

function startGame() {
  const count = parseInt(document.getElementById("playerCount").value);
  players = [];

for (let i = 0; i < count; i++) {
  players.push({
    pos: 0,
    emoji: playerConfigs[i].emoji,
    color: playerConfigs[i].color,
    label: playerConfigs[i].label
  });
}


  currentPlayer = 0;
  usedQuestions = [];

  buildBoard();
  updateTokens();

  document.getElementById("rollBtn").disabled = false;
  document.getElementById("statusText").textContent = "Player 1's turn";
}

function buildBoard() {
  const board = document.getElementById("board");
  board.innerHTML = "";

  for (let i = 0; i < boardSize; i++) {
    const tile = document.createElement("div");
    tile.className = "tile";

    if (i === 0) tile.classList.add("start");
    if (i === boardSize - 1) tile.classList.add("finish");

    tile.textContent = i === 0 ? "START" : i === boardSize - 1 ? "FINISH" : i;
    tile.id = "tile-" + i;

    board.appendChild(tile);
  }
}

function rollDice() {
  diceValue = Math.floor(Math.random() * 6) + 1;
  document.getElementById("statusText").textContent =
    `Player ${currentPlayer + 1} rolled ${diceValue}`;

  showQuestion();
}

function showQuestion() {
  if (usedQuestions.length === questions.length) {
    usedQuestions = [];
  }

  let index;
  do {
    index = Math.floor(Math.random() * questions.length);
  } while (usedQuestions.includes(index));

  usedQuestions.push(index);
  const q = questions[index];

  document.getElementById("questionBox").classList.remove("hidden");
  document.getElementById("questionText").textContent = q.q;

  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.onclick = () => answerQuestion(i === q.answer);
    optionsDiv.appendChild(btn);
  });
}

function answerQuestion(isCorrect) {
  const box = document.getElementById("questionBox");
  box.classList.add("hidden");

  if (isCorrect) {
    correctSound.currentTime = 0;
    correctSound.play();

    alert(`✅ Correct! You rolled ${diceValue}`);

    players[currentPlayer].pos += diceValue;

    if (players[currentPlayer].pos >= boardSize - 1) {
      winSound.currentTime = 0;
      winSound.play();
      launchConfetti();
      alert(`🎉 Player ${currentPlayer + 1} wins!`);
      document.getElementById("rollBtn").disabled = true;
      return;
    }
  } else {
    wrongSound.currentTime = 0;
    wrongSound.play();
    alert("❌ Incorrect! No movement this turn.");
  }

  updateTokens();
  currentPlayer = (currentPlayer + 1) % players.length;
  document.getElementById("statusText").textContent =
    `Player ${currentPlayer + 1}'s turn`;
}



function updateTokens() {
  document.querySelectorAll(".token").forEach(t => t.remove());

  players.forEach((player, i) => {
    const tile = document.getElementById("tile-" + player.pos);
    if (!tile) return;

    const token = document.createElement("div");
    token.className = "token";
    token.style.background = player.color;

    token.innerHTML = `
      <span class="emoji">${player.emoji}</span>
      <span class="label">P${i + 1}</span>
    `;

    token.style.left = `${4 + (i % 2) * 16}px`;
token.style.top = `${4 + Math.floor(i / 2) * 16}px`;

    tile.appendChild(token);
  });
}

function launchConfetti() {
  confetti({
    particleCount: 150,
    spread: 80,
    origin: { y: 0.6 }
  });

  setTimeout(() => {
    confetti({
      particleCount: 120,
      spread: 100,
      origin: { y: 0.4 }
    });
  }, 500);
}
