import { saveGameResult } from "../../../services/gameProgress";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ScienceExplorer.css";

const scienceQuestions = [
  {
    category: "Space",
    icon: "🪐",
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Venus", "Jupiter"],
    answer: "Mars",
    hint: "This planet looks reddish because of iron oxide on its surface.",
  },
  {
    category: "Animals",
    icon: "🐾",
    question: "Which animal is the largest on Earth?",
    options: ["Elephant", "Giraffe", "Blue Whale", "Shark"],
    answer: "Blue Whale",
    hint: "It lives in the ocean and is even larger than the biggest dinosaurs.",
  },
  {
    category: "Human Body",
    icon: "❤️",
    question: "Which organ pumps blood around your body?",
    options: ["Brain", "Lungs", "Stomach", "Heart"],
    answer: "Heart",
    hint: "It beats continuously to keep your blood moving.",
  },
  {
    category: "Nature",
    icon: "🌱",
    question: "What do plants mainly absorb from the Sun to make food?",
    options: ["Sunlight", "Sand", "Moonlight", "Wind"],
    answer: "Sunlight",
    hint: "Plants use this energy in a process called photosynthesis.",
  },
  {
    category: "Physics",
    icon: "⚡",
    question: "What force pulls objects toward Earth?",
    options: ["Magnetism", "Gravity", "Friction", "Electricity"],
    answer: "Gravity",
    hint: "This force keeps us on the ground.",
  },
  {
    category: "Space",
    icon: "🌙",
    question: "What is Earth's natural satellite?",
    options: ["The Sun", "Mars", "The Moon", "Venus"],
    answer: "The Moon",
    hint: "We can see it shining in the night sky.",
  },
  {
    category: "Animals",
    icon: "🦋",
    question: "What does a caterpillar become?",
    options: ["A frog", "A butterfly", "A fish", "A bird"],
    answer: "A butterfly",
    hint: "It goes through a transformation called metamorphosis.",
  },
  {
    category: "Human Body",
    icon: "🧠",
    question: "Which part of the body helps us think?",
    options: ["Heart", "Liver", "Brain", "Kidney"],
    answer: "Brain",
    hint: "It is inside your head and controls many body activities.",
  },
  {
    category: "Science",
    icon: "💧",
    question: "At what temperature does water boil at sea level?",
    options: ["50°C", "75°C", "100°C", "150°C"],
    answer: "100°C",
    hint: "It is the same number as 10 × 10 degrees Celsius.",
  },
  {
    category: "Nature",
    icon: "🌈",
    question: "How many colors are traditionally named in a rainbow?",
    options: ["5", "6", "7", "8"],
    answer: "7",
    hint: "Think of VIBGYOR.",
  },
];

function ScienceExplorer() {
  const navigate = useNavigate();

  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [gameFinished, setGameFinished] = useState(false);

  const currentQuestion = scienceQuestions[questionIndex];

  const handleAnswer = (option) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(option);

    if (option === currentQuestion.answer) {
      setScore((previous) => previous + 10);
    }
  };

  const nextQuestion = () => {
    if (questionIndex === scienceQuestions.length - 1) {
        saveGameResult({
    gameId: "science-explorer",
    gameName: "Science Explorer",
    score: score,
    maxScore: 100
  });
      setGameFinished(true);
      return;
    }

    setQuestionIndex((previous) => previous + 1);
    setSelectedAnswer(null);
    setShowHint(false);
  };

  const restartGame = () => {
    setQuestionIndex(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowHint(false);
    setGameFinished(false);
  };

  const progress =
    ((questionIndex + 1) / scienceQuestions.length) * 100;

  if (gameFinished) {
    return (
      <div className="science-page">
        <div className="science-result-card">
          <div className="science-result-icon">🏆</div>

          <h1>Science Mission Complete!</h1>

          <p>You explored the world of science!</p>

          <div className="science-score-box">
            <span>Your Final Score</span>
            <strong>{score} / 100</strong>
          </div>

          <div className="science-result-message">
            {score >= 80
              ? "Amazing! You are a Science Superstar! 🔬🌟"
              : score >= 50
              ? "Great explorer! Keep discovering new things! 🚀"
              : "Good effort! Curiosity is the first step to learning! 💡"}
          </div>

          <button
            className="science-primary-btn"
            onClick={restartGame}
          >
            🔄 Explore Again
          </button>

          <button
            className="science-secondary-btn"
            onClick={() => navigate("/games")}
          >
            Back to Game Library
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="science-page">
      <div className="science-container">

        <button
          className="science-back-btn"
          onClick={() => navigate("/games")}
        >
          ← Back to Games
        </button>

        <div className="science-header">
          <div className="science-header-icon">🔬</div>

          <div>
            <h1>Science Explorer</h1>
            <p>Discover, learn, and explore the universe!</p>
          </div>
        </div>

        <div className="science-stats">
          <div className="science-stat">
            <span>Question</span>
            <strong>
              {questionIndex + 1} / {scienceQuestions.length}
            </strong>
          </div>

          <div className="science-stat">
            <span>⭐ Score</span>
            <strong>{score}</strong>
          </div>
        </div>

        <div className="science-progress-track">
          <div
            className="science-progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        <section className="science-question-card">

          <div className="science-category">
            {currentQuestion.icon} {currentQuestion.category}
          </div>

          <h2>{currentQuestion.question}</h2>

          <p className="science-instruction">
            Choose the correct answer.
          </p>

          <div className="science-options">
            {currentQuestion.options.map((option, index) => {
              let className = "science-option";

              if (selectedAnswer !== null) {
                if (option === currentQuestion.answer) {
                  className += " science-correct";
                } else if (option === selectedAnswer) {
                  className += " science-incorrect";
                }
              }

              return (
                <button
                  key={index}
                  className={className}
                  disabled={selectedAnswer !== null}
                  onClick={() => handleAnswer(option)}
                >
                  <span className="science-option-letter">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span>{option}</span>
                </button>
              );
            })}
          </div>

          <button
            className="science-hint-btn"
            onClick={() => setShowHint(!showHint)}
          >
            💡 {showHint ? "Hide Hint" : "Need a Hint?"}
          </button>

          {showHint && (
            <div className="science-hint-box">
              💡 {currentQuestion.hint}
            </div>
          )}

          {selectedAnswer !== null && (
            <div
              className={
                selectedAnswer === currentQuestion.answer
                  ? "science-feedback science-feedback-correct"
                  : "science-feedback science-feedback-wrong"
              }
            >
              {selectedAnswer === currentQuestion.answer
                ? "🎉 Correct! You earned 10 points!"
                : `😊 Good try! The correct answer is ${currentQuestion.answer}.`}
            </div>
          )}

          {selectedAnswer !== null && (
            <button
              className="science-primary-btn"
              onClick={nextQuestion}
            >
              {questionIndex === scienceQuestions.length - 1
                ? "Finish Mission 🏆"
                : "Next Question →"}
            </button>
          )}

        </section>

        <p className="science-footer">
          🌍 Keep asking questions. Every discovery starts with curiosity!
        </p>

      </div>
    </div>
  );
}

export default ScienceExplorer;
