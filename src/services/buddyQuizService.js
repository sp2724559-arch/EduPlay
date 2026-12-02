
// src/services/buddyQuizService.js

const mathQuestions = [
  { question: "What is 8 × 7?", answer: "56", explanation: "8 multiplied by 7 equals 56." },
  { question: "What is 45 + 29?", answer: "74", explanation: "45 + 29 = 74." },
  { question: "What is 100 - 37?", answer: "63", explanation: "100 - 37 = 63." },
  { question: "What is 12 × 6?", answer: "72", explanation: "12 multiplied by 6 equals 72." },
  { question: "What is 81 ÷ 9?", answer: "9", explanation: "81 divided by 9 equals 9." },
  { question: "What is 15 + 28?", answer: "43", explanation: "15 + 28 = 43." },
  { question: "What is 9 × 9?", answer: "81", explanation: "9 multiplied by 9 equals 81." },
];

const generalKnowledgeQuestions = [
  {
    question: "Which planet is known as the Red Planet?",
    answer: "Mars",
    explanation: "Mars looks reddish because its surface contains iron oxide, commonly called rust.",
  },
  {
    question: "Which is the largest ocean on Earth?",
    answer: "Pacific",
    explanation: "The Pacific Ocean is the largest and deepest ocean on Earth.",
  },
  {
    question: "What is the capital of India?",
    answer: "New Delhi",
    explanation: "New Delhi is the capital of India.",
  },
  {
    question: "How many sides does a hexagon have?",
    answer: "6",
    explanation: "A hexagon is a polygon with six sides.",
  },
  {
    question: "How many days are there in a leap year?",
    answer: "366",
    explanation: "A leap year has 366 days, including February 29.",
  },
];

let activeQuiz = null;

const pickRandom = (items) =>
  items[Math.floor(Math.random() * items.length)];

export function createMathQuiz() {
  activeQuiz = {
    ...pickRandom(mathQuestions),
    type: "math",
  };

  return `🧮 Maths Challenge!\n\n${activeQuiz.question}\n\nSend your answer to Buddy!`;
}

export function createGKQuiz() {
  activeQuiz = {
    ...pickRandom(generalKnowledgeQuestions),
    type: "gk",
  };

  return `🧠 General Knowledge Challenge!\n\n${activeQuiz.question}\n\nSend your answer to Buddy!`;
}

export function checkActiveQuizAnswer(userAnswer) {
  if (!activeQuiz) return null;

  const correctAnswer = activeQuiz.answer.toLowerCase().trim();
  const submittedAnswer = userAnswer.toLowerCase().trim();

  if (submittedAnswer === correctAnswer) {
    const explanation = activeQuiz.explanation;
    activeQuiz = null;

    return `🎉 Correct! Excellent work!\n\n${explanation}\n\n🌟 You're doing amazing! Want another quiz?`;
  }

  return `❌ Not quite! Try again. 😊\n\nHere's a hint: think carefully about the question and send your answer again!`;
}

export function cancelActiveQuiz() {
  activeQuiz = null;
}
