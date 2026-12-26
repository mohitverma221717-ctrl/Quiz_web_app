// Step 3: questions data
const questions = [
  { text: "What does CPU stand for?",
    options: ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Control Processing Unit"], correct: 0 },
  { text: "Which memory is temporary and cleared when power is off?",
    options: ["ROM", "Hard Disk", "RAM", "SSD"], correct: 2 },
  { text: "How many bits are in 1 byte?",
    options: ["4", "8", "16", "32"], correct: 1 },
  { text: "Which protocol is used for secure websites?",
    options: ["HTTP", "FTP", "SMTP", "HTTPS"], correct: 3 },
  { text: "Which device is used to connect different networks together?",
    options: ["Keyboard", "Router", "Monitor", "Scanner"], correct: 1 }
];

let current = 0;
let score = 0;
let answered = false;

const quizEl = document.getElementById("quiz");
const resultEl = document.getElementById("result");
const progressEl = document.getElementById("progress");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("next");
const scoreEl = document.getElementById("score");
const messageEl = document.getElementById("message");
const restartBtn = document.getElementById("restart");

function letter(index) {
  return String.fromCharCode(65 + index); // 0 -> A, 1 -> B ...
}

// Step 4: show one question
function showQuestion() {
  const q = questions[current];
  answered = false;
  progressEl.textContent = "Question " + (current + 1) + " of " + questions.length;
  questionEl.textContent = q.text;
  feedbackEl.textContent = "";
  nextBtn.hidden = true;
  optionsEl.innerHTML = "";

  q.options.forEach(function (text, index) {
    const btn = document.createElement("button");
    btn.className = "option";
    btn.textContent = letter(index) + ") " + text;
    optionsEl.appendChild(btn);
  });
}

showQuestion();
