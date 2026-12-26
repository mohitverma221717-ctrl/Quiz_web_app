# Prompt Log

## Part A - Prompt 1: write spec.md
Prompt: Role: You are a patient teacher helping a beginner. Task: Help me write spec.md for a Quiz web app using HTML, CSS and JavaScript. Include: what it does, inputs, outputs, rules, and 6 test cases. Context: Plain HTML, CSS and JavaScript only. No libraries. I am a student. Rules: Do NOT write any code. Ask me questions if anything is unclear. Output: A Markdown file with clear headings.
AI result: worked
What I changed myself: Set topic to Computer Basics Quiz and added rule 6 (3 wrong answers in a row ends the quiz early) plus test case 7.

## Part A - Prompt 2: write plan.md
Prompt: Read spec.md. Create plan.md that splits the app into 8 small steps. Each step must be testable by opening index.html in the browser. Do NOT write code yet. Wait for me to say "go".
AI result: worked
What I changed myself: Added step 9 for the 3-wrong-in-a-row rule from spec.md.

## Step 1: HTML structure
Prompt: Do Step 1 of plan.md only. Create index.html with: a title, a quiz section (progress, question, options area, feedback line, Next button) and a result section (score, message, Restart button). Hide the Next button and the result section at the start using the hidden attribute. Link style.css and script.js (create both empty). No CSS or JavaScript yet.
AI result: worked
What I changed myself: Set heading to "Computer Basics Quiz" to match my topic.

## Step 2: CSS styling
Prompt: Do Step 2 of plan.md only. Write style.css: centered white card on a light background, max width 520px, rounded corners, a soft shadow, big readable text. Style option buttons with a border and a hover effect. Add classes .correct (green) and .wrong (red) for option buttons, and a .primary button style. Do not change index.html or script.js.
AI result: worked
What I changed myself: Kept [hidden] { display: none !important; } and verified only style.css changed.

## Step 3: Questions data
Prompt: Do Step 3 of plan.md only. In script.js create a const array "questions" with 5 objects about Computer Basics. Each object has: text, options (array of 4 strings) and correct (index 0 to 3). Do not write any other code.
AI result: worked
What I changed myself: Wrote 5 Computer Basics questions with answers A, C, B, D, B.

## Step 4: Show one question
Prompt: Do Step 4 of plan.md only. In script.js add variables current, score and answered, get the HTML elements by id, and write showQuestion(). It shows "Question X of 5", the question text, and creates one button per option labelled A), B), C), D). Call showQuestion() when the page loads. No answer checking yet.
AI result: worked
What I changed myself: Confirmed option buttons render with A)-D) labels and no click handler yet.

## Step 5: Check the answer
Prompt: Do Step 5 of plan.md only. Write selectAnswer(index). It must ignore a second click, disable all option buttons, add 1 to score if correct, mark the chosen button green (correct) or red (wrong), highlight the right answer, and show "Correct!" or "Wrong. The correct answer is X." Do not add the Next button logic yet.
AI result: worked
What I changed myself: Verified answered flag blocks double clicks and Next button stays hidden.

## Step 6: Next button and progress
Prompt: Do Step 6 of plan.md only. After an answer, show the Next button. On the last question its text must be "See result". Next goes to the following question. Do not build the result screen yet.
AI result: worked
What I changed myself: Confirmed Next stays hidden before answering and says "See result" on question 5.

## Step 7: Final result
Prompt: Do Step 7 of plan.md only. Write resultMessage(points): 4 or 5 gives "Excellent", 2 or 3 gives "Good", otherwise "Try again". Write showResult(): hide the quiz section, show the result section, show "score / total" and the message.
AI result: worked
What I changed myself: Connected else branch in nextStep() to showResult().

## Step 8: Restart
Prompt: Do Step 8 of plan.md only. Write restart(): reset current and score to 0, hide the result, show the quiz, show question 1. Connect it to the Restart button. Keep everything else working.
AI result: worked
What I changed myself: Verified Restart returns to Question 1 with score 0.

## Step 9: Own rule (3 wrong answers in a row)
Prompt: Do Step 9 of plan.md only. Change only script.js. Track wrongStreak: reset to 0 on a correct answer and in restart(), add 1 on a wrong answer. When wrongStreak reaches 3, append " 3 wrong in a row — quiz ended." to feedback, change the Next button text to "See result", and go to showResult() when clicked. Explain what you changed in 3 lines.
AI result: worked
What I changed myself: Verified 3 wrong answers in a row ends the quiz early and Restart resets wrongStreak.

## Part C: Edge case review
Prompt: Review script.js. Do NOT rewrite it. List edge cases that could break the quiz, for example clicking an option twice, restarting in the middle, an empty questions array, a question with a wrong correct index. For each one, say what currently happens.
AI result: worked
What I changed myself: Tested clicking an option twice and restarting after 3 wrong answers; kept script.js unchanged.

## Part C: README
Prompt: Write README.md for this Quiz App: what it is, how to run it (open index.html), the files and what each one does, and how to change the questions. Base it only on the files in this folder. Do not invent features.
AI result: worked
What I changed myself: Verified every sentence in README.md matches the 7 files in this folder.
