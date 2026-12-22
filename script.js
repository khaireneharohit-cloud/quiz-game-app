
const questions = [
  {
    question: "भारताची राजधानी कोणती?",
    answers: ["मुंबई", "दिल्ली", "पुणे", "जयपूर"],
    correct: 1
  },
  {
    question: "महाराष्ट्राची राजधानी कोणती?",
    answers: ["नाशिक", "पुणे", "मुंबई", "नागपूर"],
    correct: 2
  },
  {
    question: "भारताचा राष्ट्रीय पक्षी कोणता?",
    answers: ["मोर", "पोपट", "कावळा", "गरुड"],
    correct: 0
  },
  {
    question: "एका आठवड्यात किती दिवस असतात?",
    answers: ["5", "6", "7", "8"],
    correct: 2
  },
  {
    question: "सूर्य कोणत्या दिशेला उगवतो?",
    answers: ["पश्चिम", "पूर्व", "उत्तर", "दक्षिण"],
    correct: 1
  }
];

// Sound Effects
const correctSound = new Audio(
  "https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3"
);

const wrongSound = new Audio(
  "https://assets.mixkit.co/active_storage/sfx/2955/2955-preview.mp3"
);

let current = 0;
let score = 0;
let time = 15;
let timer;
let answered = false;

let highScore =
  Number(localStorage.getItem("quizHighScore")) || 0;

const welcomeEl = document.getElementById("welcome");
const quizEl = document.getElementById("quiz");
const startBtn = document.getElementById("start");
const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const scoreEl = document.getElementById("score");
const timerEl = document.getElementById("timer");
const nextBtn = document.getElementById("next");
const restartBtn = document.getElementById("restart");

function updateScore() {
  scoreEl.textContent =
    "गुण: " + score + " | सर्वोच्च गुण: " + highScore;
}

startBtn.onclick = () => {
  welcomeEl.style.display = "none";
  quizEl.style.display = "block";

  current = 0;
  score = 0;
  updateScore();
  showQuestion();
};

function showQuestion() {
  clearInterval(timer);

  answered = false;
  time = 15;

  if (current >= questions.length) {
    finishQuiz();
    return;
  }

  const q = questions[current];

  questionEl.textContent = q.question;
  answersEl.innerHTML = "";

  q.answers.forEach((answer, index) => {
    const btn = document.createElement("button");

    btn.textContent = answer;
    btn.className = "answer-btn";

    btn.onclick = () => checkAnswer(index, btn);

    answersEl.appendChild(btn);
  });

  nextBtn.style.display = "block";
  nextBtn.disabled = true;
  restartBtn.style.display = "none";

  updateTimer();

  timer = setInterval(() => {
    time--;
    updateTimer();

    if (time <= 0) {
      clearInterval(timer);
      answered = true;
      disableAnswers();
      nextBtn.disabled = false;
    }
  }, 1000);
}

function updateTimer() {
  timerEl.textContent = "वेळ: " + time + " सेकंद";
}

function playSound(sound) {
  sound.currentTime = 0;
  sound.play().catch(() => {});
}

function checkAnswer(index, btn) {
  if (answered) return;

  answered = true;
  clearInterval(timer);

  const correct = questions[current].correct;

  if (index === correct) {
    score++;
    btn.style.background = "#b7f7c1";
    playSound(correctSound);
  } else {
    btn.style.background = "#ffbaba";
    answersEl.children[correct].style.background = "#b7f7c1";
    playSound(wrongSound);
  }

  disableAnswers();
  updateScore();

  nextBtn.disabled = false;
}

function disableAnswers() {
  document.querySelectorAll(".answer-btn").forEach(btn => {
    btn.disabled = true;
  });
}

nextBtn.onclick = () => {
  if (!answered) return;

  current++;
  showQuestion();
};

function finishQuiz() {
  clearInterval(timer);

  if (score > highScore) {
    highScore = score;
    localStorage.setItem("quizHighScore", highScore);
  }

  questionEl.textContent = "🎉 अभिनंदन!";

  answersEl.innerHTML = `
    <h2>तुमचा Quiz पूर्ण झाला!</h2>
    <h1 style="color:#22a45a;">
      🏆 ${score} / ${questions.length}
    </h1>
    <h3 style="color:#6545c5;">
      सर्वोच्च गुण: ${highScore}
    </h3>
    <p>तुम्ही खूप छान खेळलात!</p>
    <h1>🎊🎉🏆🎊</h1>
  `;

  timerEl.textContent = "Final Result";
  updateScore();

  nextBtn.style.display = "none";
  restartBtn.style.display = "block";
}

restartBtn.onclick = () => {
  current = 0;
  score = 0;
  updateScore();
  showQuestion();
};
