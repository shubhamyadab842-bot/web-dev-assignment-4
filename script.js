/* =========================================================
   Web Dev I - Lab Assignment 4
   JavaScript Quiz Game (runs in the browser console)

   How to run:
   1. Open any web page in your browser (e.g. about:blank)
   2. Press F12 (or Ctrl + Shift + J) to open the Console
   3. Paste this whole file and press Enter
   ========================================================= */

// 1. Quiz questions array: each item is an object with a question and an answer
const quizQuestions = [
  {
    question: "Which language is used to add interactivity to web pages?",
    answer: "javascript"
  },
  {
    question: "What does CSS stand for? (Cascading Style ...)",
    answer: "sheets"
  },
  {
    question: "Which HTML tag is used to create a hyperlink?",
    answer: "a"
  },
  {
    question: "Which keyword is used to declare a constant in JavaScript?",
    answer: "const"
  },
  {
    question: "Which method converts a string to lowercase in JavaScript?",
    answer: "tolowercase"
  },
  {
    question: "Which CSS property is used to change the text colour?",
    answer: "color"
  },
  {
    question: "What does HTML stand for? (HyperText Markup ...)",
    answer: "language"
  }
];

// 2. Function that runs the whole quiz
function runQuiz() {
  // 3. Score starts at zero
  let score = 0;

  // 4. Loop through every question one by one
  for (let i = 0; i < quizQuestions.length; i++) {
    // 5. Ask the question and store the user's response
    const userInput = prompt(
      "Question " + (i + 1) + " of " + quizQuestions.length + ":\n" +
      quizQuestions[i].question
    );

    // Handle the Cancel button (prompt returns null)
    if (userInput === null) {
      alert("Quiz cancelled.");
      return;
    }

    // 6. Normalize the input: remove extra spaces and ignore capital letters
    const userAnswer = userInput.trim().toLowerCase();
    const correctAnswer = quizQuestions[i].answer.toLowerCase();

    // 7. Check the answer with if-else
    if (userAnswer === correctAnswer) {
      score++;
      // 8. Immediate feedback for a correct answer
      alert("Correct! \nCurrent score: " + score);
    } else {
      // 8. Immediate feedback for a wrong answer (show the right one)
      alert(
        "Wrong! \nThe correct answer is: " + quizQuestions[i].answer +
        "\nCurrent score: " + score
      );
    }
  }

  // 9. Show the final score
  const total = quizQuestions.length;
  let message = "Quiz finished!\nYour final score: " + score + " out of " + total;

  // Extra: score-based message
  if (score === total) {
    message += "\nPerfect score! Excellent work!";
  } else if (score >= total / 2) {
    message += "\nGood job! Keep practising.";
  } else {
    message += "\nDon't give up. Try again!";
  }

  alert(message);

  // Extra: restart option
  if (confirm("Do you want to play again?")) {
    runQuiz();
  }
}

// Start the quiz
runQuiz();