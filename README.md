# Computer Basics Quiz

A simple quiz web app built with plain HTML, CSS, and JavaScript. It shows 5 multiple-choice questions on computer basics one at a time, checks each answer immediately, tracks your score, and displays a final result. If you give 3 wrong answers in a row, the quiz ends early.

## How to run it

Open `index.html` in any web browser. No server, build step, or extra libraries are needed.

## Files

- `index.html` — Page structure with the quiz section (`#quiz`) and result section (`#result`). The Next button and result section start hidden using the `hidden` attribute.
- `style.css` — Card layout, typography, option button styles (`.correct` and `.wrong`), `.primary` button styles, and `[hidden] { display: none !important; }`.
- `script.js` — Holds the 5 questions, renders one question at a time, checks answers, locks options, handles Next/See result, ends early after 3 wrong answers in a row, shows the final score and message, and handles Restart.
- `spec.md` — Specification covering what the app does, inputs, outputs, rules (including rule 6 for 3 wrong answers in a row), and 7 test cases.
- `plan.md` — Step-by-step build plan used to create the app.
- `prompt_log.md` — Record of every prompt used during the build, the result, and what was changed.
- `README.md` — Project overview and usage instructions.

## How to change the questions

Open `script.js` and edit the `questions` array at the top of the file. Each item is an object with:

- `text`: the question string.
- `options`: an array of 4 answer strings (displayed as `A)`, `B)`, `C)`, `D)`).
- `correct`: the index of the correct answer (`0` for A, `1` for B, `2` for C, `3` for D).
