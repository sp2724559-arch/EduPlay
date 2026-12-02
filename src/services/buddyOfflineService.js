import {
  createMathQuiz,
  createGKQuiz,
  checkActiveQuizAnswer,
} from "./buddyQuizService";
// src/services/buddyOfflineService.js

const mathsQuestions = [
  { question: "What is 8 × 7?", answer: "56" },
  { question: "What is 45 + 29?", answer: "74" },
  { question: "What is 100 - 37?", answer: "63" },
  { question: "What is 12 × 6?", answer: "72" },
  { question: "What is 81 ÷ 9?", answer: "9" },
  { question: "What is 15 + 28?", answer: "43" },
  { question: "What is 9 × 9?", answer: "81" },
];

const scienceFacts = [
  "🌞 The Sun is a star, and it gives Earth light and heat.",
  "🐙 Octopuses have three hearts!",
  "🌍 Earth is the only planet we currently know to support life.",
  "🦴 Your bones help support your body and protect important organs.",
  "🌿 Plants use sunlight, water, and carbon dioxide to make their food.",
  "⚡ Lightning is a giant electrical spark in the atmosphere.",
  "🌙 The Moon does not make its own light. It reflects sunlight.",
];

const stories = [
  `🌟 The Little Star

Once upon a time, a little star thought it was too small to shine.

One night, a lost traveler looked up and used the little star's light to find the way home.

The star learned that even a small light can make a big difference.

✨ Moral: Never underestimate the power of your small efforts!`,

  `🐢 The Clever Turtle

A turtle and a rabbit decided to race. The rabbit ran very fast but stopped to rest.

The turtle kept moving slowly and steadily. Eventually, the turtle reached the finish line first!

🏆 Moral: Consistency and patience can help you succeed.`,

  `🚀 The Young Space Explorer

A young explorer built a tiny rocket and dreamed of visiting Mars.

Every day, she studied maths and science to improve her rocket.

Years later, her hard work helped her become a space scientist.

🌠 Moral: Dreams become achievable when you learn and work hard.`,
];

const generalKnowledge = [
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Venus", "Jupiter"],
    answer: "Mars",
  },
  {
    question: "How many days are there in a leap year?",
    options: ["364", "365", "366", "367"],
    answer: "366",
  },
  {
    question: "Which is the largest ocean on Earth?",
    options: ["Atlantic", "Indian", "Arctic", "Pacific"],
    answer: "Pacific",
  },
  {
    question: "What is the capital of India?",
    options: ["Mumbai", "New Delhi", "Bhopal", "Jaipur"],
    answer: "New Delhi",
  },
  {
    question: "How many sides does a hexagon have?",
    options: ["5", "6", "7", "8"],
    answer: "6",
  },
];

const pickRandom = (items) =>
  items[Math.floor(Math.random() * items.length)];

export function getOfflineBuddyReply(message) {
  const text = message.toLowerCase().trim();
  // Check if the player is answering an active quiz
const quizAnswer = checkActiveQuizAnswer(text);

if (quizAnswer !== null) {
  return quizAnswer;
}

// Maths quiz
if (
  text.includes("math quiz") ||
  text.includes("maths quiz") ||
  text.includes("mathematics quiz") ||
  text.includes("math question")
) {
  return createMathQuiz();
}

  // Science facts
  if (
    text.includes("science fact") ||
    text.includes("fun fact") ||
    text.includes("interesting fact")
  ) {
    return `🔬 Here's a fun science fact!\n\n${pickRandom(scienceFacts)}\n\nWould you like another science fact? 🌟`;
  }

  // Stories
  if (
    text.includes("story") ||
    text.includes("stories") ||
    text.includes("bedtime")
  ) {
    return pickRandom(stories);
  } 
  // General knowledge quiz
if (
  text.includes("quiz") ||
  text.includes("general knowledge") ||
  text.includes("gk question")
) {
  return createGKQuiz();
}

  // Photosynthesis
  if (text.includes("photosynthesis")) {
    return `🌱 Photosynthesis is how plants make their own food!

Plants use three important things:
☀️ Sunlight
💧 Water from the soil
🌬️ Carbon dioxide from the air

Their leaves use these ingredients to make sugar (food) and release oxygen into the air.

That's one reason plants are so important to life on Earth! 🌍`;
  }

  // Solar system
  if (
    text.includes("solar system") ||
    text.includes("planets") ||
    text.includes("planet")
  ) {
    return `🪐 Our Solar System has eight planets!

🌟 Mercury – closest to the Sun
🌟 Venus – hottest planet
🌍 Earth – our home
🔴 Mars – the Red Planet
🟠 Jupiter – the largest planet
🪐 Saturn – famous for its rings
🔵 Uranus – rotates on its side
🔵 Neptune – very distant and windy

Our Solar System is amazing! 🚀`;
  }

  // Animals
  if (
    text.includes("animal") ||
    text.includes("animals") ||
    text.includes("wildlife")
  ) {
    return `🐾 Animals are amazing!

Some animals live on land, some in water, and others can fly.

🐘 Elephants are the largest land animals.
🐬 Dolphins are intelligent marine mammals.
🦅 Eagles have excellent eyesight.
🐆 Cheetahs are among the fastest land animals.

Which animal would you like to learn about?`;
  }

  // English learning
  if (
    text.includes("english") ||
    text.includes("grammar") ||
    text.includes("vocabulary") ||
    text.includes("word meaning")
  ) {
    return `📚 Let's improve our English!

Today's word: **Curious**

Meaning: Wanting to know or learn something.

Example: "The curious student asked many questions about space."

Try making your own sentence using the word *curious*! ✨`;
  }

  // Default response
  return `👋 Hi! I'm Buddy, your EduPlay learning companion.

I can help you learn even while offline!

🧮 Try: "Give me a maths quiz"
🔬 Try: "Tell me a science fact"
📚 Try: "Tell me an educational story"
🧠 Try: "Give me a general knowledge quiz"
🌱 Try: "Explain photosynthesis"

Let's learn something fun today! 🚀`;
}
