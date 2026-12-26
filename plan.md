# Quiz App: plan

Each step is small and can be tested by opening `index.html` in a browser.

1. **HTML structure** (`index.html`, empty `style.css`, empty `script.js`): Add the card layout, quiz section, result section, hidden Next button, and hidden result section.
2. **CSS styling** (`style.css`): Center the white card, style typography, option buttons, `.correct`, `.wrong`, and `.primary` buttons, and enforce `[hidden]`.
3. **Questions data in JavaScript** (`script.js`): Add the `questions` array with 5 computer basics multiple-choice questions.
4. **Show one question with its options** (`script.js`): Add state variables, DOM references, `letter(index)`, and `showQuestion()`, then call `showQuestion()`.
5. **Check the answer, lock the options, update the score** (`script.js`): Add `selectAnswer(index)` to ignore repeat clicks, disable options, update `score`, highlight right/wrong buttons, and show feedback.
6. **Next button and progress** (`script.js`): Show the Next button after answering (labelled `"See result"` on the last question) and add `nextStep()`.
7. **Final result and message** (`script.js`): Add `resultMessage(points)` and `showResult()`, and call `showResult()` from `nextStep()`.
8. **Restart button** (`script.js`): Add `restart()` to reset state and return to question 1, and connect it to the Restart button.
9. **Own rule twist** (`script.js`): Track consecutive wrong answers (`wrongStreak`). On 3 wrong answers in a row, show an early-end note, change the button to `"See result"`, jump to results when clicked, and reset `wrongStreak` in `restart()`.
