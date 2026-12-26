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
let wrongStreak = 0;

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
    btn.addEventListener("click", function () { selectAnswer(index); });
    optionsEl.appendChild(btn);
  });
}

// Step 5: check the answer and keep the score
function selectAnswer(index) {
  if (answered) return;
  answered = true;

  const q = questions[current];
  const buttons = optionsEl.querySelectorAll(".option");
  buttons.forEach(function (b) { b.disabled = true; });

  if (index === q.correct) {
    score++;
    wrongStreak = 0;
    buttons[index].classList.add("correct");
    feedbackEl.textContent = "Correct!";
  } else {
    wrongStreak++;
    buttons[index].classList.add("wrong");
    buttons[q.correct].classList.add("correct");
    feedbackEl.textContent = "Wrong. The correct answer is " + letter(q.correct) + ".";
    if (wrongStreak >= 3) {
      feedbackEl.textContent += " 3 wrong in a row — quiz ended.";
    }
  }

  // Step 6: show the Next button (Step 9: "See result" on 3 wrong in a row)
  nextBtn.textContent = (current === questions.length - 1 || wrongStreak >= 3) ? "See result" : "Next";
  nextBtn.hidden = false;
}

function nextStep() {
  current++;
  if (wrongStreak >= 3 || current >= questions.length) {
    showResult();
  } else {
    showQuestion();
  }
}

// Step 7: final result
function resultMessage(points) {
  if (points >= 4) {
    return "Excellent";
  } else if (points >= 2) {
    return "Good";
  } else {
    return "Try again";
  }
}

function showResult() {
  quizEl.hidden = true;
  resultEl.hidden = false;
  scoreEl.textContent = score + " / " + questions.length;
  messageEl.textContent = resultMessage(score);
}

// Step 8: restart
function restart() {
  current = 0;
  score = 0;
  wrongStreak = 0;
  resultEl.hidden = true;
  quizEl.hidden = false;
  showQuestion();
}

nextBtn.addEventListener("click", nextStep);
restartBtn.addEventListener("click", restart);
showQuestion();
