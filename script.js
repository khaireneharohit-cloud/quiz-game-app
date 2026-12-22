
const questions = [
  {
    question: "What is the capital of India?",
    answers: ["Mumbai", "Delhi", "Pune", "Jaipur"],
    correct: "Delhi"
  },
  {
    question: "How many days are in a week?",
    answers: ["5", "6", "7", "8"],
    correct: "7"
  },
  {
    question: "Which animal is called King of Jungle?",
    answers: ["Tiger", "Lion", "Elephant", "Horse"],
    correct: "Lion"
  },
  {
    question: "What is 5 + 5?",
    answers: ["8", "9", "10", "11"],
    correct: "10"
  },
  {
    question: "Which planet do we live on?",
    answers: ["Mars", "Venus", "Earth", "Jupiter"],
    correct: "Earth"
  }
];

let currentQuestion = 0;
let score = 0;

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const scoreElement = document.getElementById("score");
const nextButton = document.getElementById("next");

function showQuestion() {
  const q = questions[currentQuestion];
  questionElement.textContent = q.question;
  answersElement.innerHTML = "";

  q.answers.forEach(answer => {
    const button = document.createElement("button");
    button.textContent = answer;

    button.onclick = () => {
      if (answer === q.correct) {
        score++;
        scoreElement.textContent = "Score: " + score;
        button.style.background = "#a5f3a5";
      } else {
        button.style.background = "#ffaaaa";
      }

      Array.from(answersElement.children).forEach(btn => {
        btn.disabled = true;
        if (btn.textContent === q.correct) {
          btn.style.background = "#a5f3a5";
        }
      });
    };

    answersElement.appendChild(button);
  });
}

nextButton.onclick = () => {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    questionElement.textContent =
      "Quiz Completed! Your Score: " + score + "/" + questions.length;
    answersElement.innerHTML = "";
    nextButton.textContent = "Play Again";
    nextButton.onclick = () => location.reload();
  }
};

showQuestion();
