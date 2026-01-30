const questions = [
  {
    q: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyperlinks Text Mark",
      "None"
    ],
    answer: 0
  },
  {
    q: "Which language is used for styling?",
    options: ["HTML", "Python", "CSS", "Java"],
    answer: 2
  },
  {
    q: "JavaScript is used for?",
    options: ["Structure", "Styling", "Logic", "Hosting"],
    answer: 2
  },
  {
    q: "Which is not a programming language?",
    options: ["HTML", "Python", "Java", "C++"],
    answer: 0
  },
  {
    q: "Frontend includes?",
    options: ["HTML CSS JS", "Python SQL", "Node JS", "PHP"],
    answer: 0
  }
];

let index = 0;
let score = 0;
let time = 15;
let timer;

const questionEl = document.getElementById("question");
const optionsEl = document.querySelectorAll(".option");
const progressEl = document.getElementById("progress");
const progressFill = document.querySelector(".progress-fill");
const timerEl = document.getElementById("timer");
const nextBtn = document.getElementById("nextBtn");

function loadQuestion() {
  resetTimer();
  const q = questions[index];
  questionEl.textContent = q.q;

  optionsEl.forEach((btn, i) => {
    btn.textContent = q.options[i];
    btn.className = "option";
    btn.onclick = () => selectOption(i);
  });

  progressEl.textContent = `${index + 1} / ${questions.length}`;
  progressFill.style.width = `${((index + 1) / questions.length) * 100}%`;
}

function selectOption(i) {
  clearInterval(timer);
  optionsEl.forEach(btn => btn.disabled = true);

  if (i === questions[index].answer) {
    optionsEl[i].classList.add("correct");
    score++;
  } else {
    optionsEl[i].classList.add("wrong");
    optionsEl[questions[index].answer].classList.add("correct");
  }

  nextBtn.style.display = "inline-block";
}

nextBtn.onclick = () => {
  index++;
  if (index < questions.length) {
    nextBtn.style.display = "none";
    optionsEl.forEach(btn => btn.disabled = false);
    loadQuestion();
  } else {
    showResult();
  }
};

function startTimer() {
  timer = setInterval(() => {
    time--;
    timerEl.textContent = `⏱ ${time}s`;
    if (time === 0) {
      clearInterval(timer);
      nextBtn.click();
    }
  }, 1000);
}

function resetTimer() {
  clearInterval(timer);
  time = 15;
  timerEl.textContent = "⏱ 15s";
  startTimer();
}

function showResult() {
  document.querySelector(".quiz-container").innerHTML = `
    <h1>🎉 Quiz Completed</h1>
    <p style="text-align:center;margin-top:15px;">
      Score: <strong>${score} / ${questions.length}</strong>
    </p>
  `;
}

loadQuestion();
