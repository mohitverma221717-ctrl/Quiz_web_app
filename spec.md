# Quiz App: spec

## What it does
A web quiz about computer basics with 5 multiple-choice questions, one at a time, and a final score.

## Inputs
Click one of 4 options (A to D) for each question. Click Next, then Restart at the end.

## Outputs
Progress ("Question 2 of 5"), Correct or Wrong feedback, the right answer highlighted, final score ("4 / 5") and a result message.

## Rules
1. 5 questions, 1 mark each.
2. After one answer, the options are locked (no changing the answer).
3. Next appears only after answering. On the last question it says "See result".
4. Score 4 or 5: "Excellent". 2 or 3: "Good". 0 or 1: "Try again".
5. Restart resets the score and returns to question 1.
6. (My own rule) If the user gives 3 wrong answers in a row, the quiz ends early: feedback notes "3 wrong in a row — quiz ended." and the Next button says "See result". Clicking Restart also resets the wrong-answer streak to 0.

## Test cases
1. All correct (A, C, B, D, B) -> 5 / 5, Excellent
2. All wrong -> 0 / 5, Try again (ends early after question 3 because of rule 6)
3. 3 correct and 2 wrong (without 3 wrong in a row) -> 3 / 5, Good
4. Click an option twice -> second click ignored, score counts only once
5. Look before answering -> Next button is hidden
6. Finish, then click Restart -> question 1, score starts again at 0
7. (My own test case) Give 3 wrong answers in a row on questions 1, 2, 3 -> feedback on question 3 says "3 wrong in a row — quiz ended.", button text changes to "See result", clicking it shows "0 / 5" and "Try again", and clicking Restart resets the streak so 2 wrong answers on the next run do not end the quiz
