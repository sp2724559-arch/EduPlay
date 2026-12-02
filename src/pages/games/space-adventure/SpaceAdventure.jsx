import { saveGameResult } from "../../../services/gameProgress";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./SpaceAdventure.css";

const questions = [
  {
    question: "Which planet do we live on?",
    options: ["Mars", "Earth", "Venus", "Jupiter"],
    answer: "Earth",
    hint: "It has oceans, land, and life!",
    fact: "Earth is the only planet we currently know to support life."
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Saturn", "Mercury", "Mars", "Neptune"],
    answer: "Mars",
    hint: "Its surface looks reddish.",
    fact: "Mars looks red because its surface contains iron-rich dust."
  },
  {
    question: "Which is the biggest planet in our solar system?",
    options: ["Earth", "Jupiter", "Venus", "Mercury"],
    answer: "Jupiter",
    hint: "It is a giant planet with a Great Red Spot.",
    fact: "Jupiter is the largest planet in our solar system."
  },
  {
    question: "What is the Sun?",
    options: ["A planet", "A moon", "A star", "An asteroid"],
    answer: "A star",
    hint: "It gives Earth light and heat.",
    fact: "The Sun is a star at the center of our solar system."
  },
  {
    question: "Which planet is famous for its rings?",
    options: ["Saturn", "Earth", "Mars", "Venus"],
    answer: "Saturn",
    hint: "Its rings are made of ice and rocky pieces.",
    fact: "Saturn has spectacular rings made mostly of ice and rocky particles."
  },
  {
    question: "Which planet is closest to the Sun?",
    options: ["Earth", "Mercury", "Mars", "Saturn"],
    answer: "Mercury",
    hint: "It is the smallest planet too.",
    fact: "Mercury is the closest planet to the Sun."
  },
  {
    question: "What is Earth's natural satellite?",
    options: ["The Sun", "Mars", "The Moon", "Venus"],
    answer: "The Moon",
    hint: "We can often see it at night.",
    fact: "The Moon orbits Earth and reflects sunlight."
  },
  {
    question: "Which planet is the hottest in our solar system?",
    options: ["Mercury", "Mars", "Jupiter", "Venus"],
    answer: "Venus",
    hint: "It has a very thick atmosphere that traps heat.",
    fact: "Venus is the hottest planet because its atmosphere traps heat extremely well."
  },
  {
    question: "What do astronauts travel in to go into space?",
    options: ["Submarine", "Spacecraft", "Bus", "Train"],
    answer: "Spacecraft",
    hint: "It is a vehicle made for space travel.",
    fact: "Astronauts use spacecraft to travel beyond Earth's atmosphere."
  },
  {
    question: "How long does Earth take to complete one rotation?",
    options: ["One hour", "One week", "About 24 hours", "One month"],
    answer: "About 24 hours",
    hint: "It takes one day.",
    fact: "Earth rotates once approximately every 24 hours, giving us day and night."
  }
];

function createShuffledQuestions() {
  return [...questions].sort(() => Math.random() - 0.5);
}

function SpaceAdventure() {
  const navigate = useNavigate();

  const [gameQuestions, setGameQuestions] = useState(createShuffledQuestions);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [answered, setAnswered] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [finished, setFinished] = useState(false);

  const question = gameQuestions[currentQuestion];

  const handleAnswer = (option) => {
    if (answered) return;

    setSelectedAnswer(option);
    setAnswered(true);

    if (option === question.answer) {
      setScore((previous) => previous + 10);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion === gameQuestions.length - 1) {
         saveGameResult({
    gameId: "space-adventure",
    gameName: "Space Adventure",
    score: score,
    maxScore: 100
  });
      setFinished(true);
      return;
    }

    setCurrentQuestion((previous) => previous + 1);
    setSelectedAnswer("");
    setAnswered(false);
    setShowHint(false);
  };

  const restartGame = () => {
    setGameQuestions(createShuffledQuestions());
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer("");
    setAnswered(false);
    setShowHint(false);
    setFinished(false);
  };

  const getOptionClass = (option) => {
    if (!answered) return "";

    if (option === question.answer) return "space-option correct";

    if (option === selectedAnswer) return "space-option wrong";

    return "space-option";
  };

  if (finished) {
    return (
      <div className="space-game">
        <div className="space-result">
          <div className="space-result-icon">
            {score >= 80 ? "🏆" : score >= 50 ? "🚀" : "🌟"}
          </div>

          <h1>Space Mission Completed!</h1>
          <p>You explored the solar system!</p>

          <div className="space-final-score">
            <span>Your Score</span>
            <strong>{score} / 100</strong>
          </div>

          <div className="space-result-message">
            {score >= 80
              ? "Amazing astronaut! You're a space expert! 🌌"
              : score >= 50
              ? "Great mission! Keep exploring the universe! 🪐"
              : "Nice try, astronaut! Practice and explore again! 🚀"}
          </div>

          <div className="space-result-buttons">
            <button onClick={restartGame}>🔄 Play Again</button>
            <button onClick={() => navigate("/games")}>🎮 Game Library</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-game">
      <div className="space-container">

        <div className="space-header">
          <button
            className="space-back"
            onClick={() => navigate("/games")}
          >
            ← Games
          </button>

          <div className="space-title">
            <span>🚀</span>
            <h1>Space Adventure</h1>
          </div>

          <div className="space-score">
            ⭐ {score}
          </div>
        </div>

        <div className="space-progress-section">
          <div className="space-progress-info">
            <span>Mission Progress</span>
            <span>{currentQuestion + 1} / {gameQuestions.length}</span>
          </div>

          <div className="space-progress-bar">
            <div
              className="space-progress-fill"
              style={{
                width: `${((currentQuestion + 1) / gameQuestions.length) * 100}%`
              }}
            />
          </div>
        </div>

        <div className="space-question-card">
          <div className="space-question-number">
            🪐 Mission {currentQuestion + 1}
          </div>

          <h2>{question.question}</h2>

          <div className="space-options">
            {question.options.map((option) => (
              <button
                key={option}
                className={getOptionClass(option)}
                onClick={() => handleAnswer(option)}
                disabled={answered}
              >
                {option}
              </button>
            ))}
          </div>

          {!answered && (
            <button
              className="space-hint-button"
              onClick={() => setShowHint(!showHint)}
            >
              💡 {showHint ? "Hide Hint" : "Show Hint"}
            </button>
          )}

          {showHint && !answered && (
            <div className="space-hint">
              💡 {question.hint}
            </div>
          )}

          {answered && (
            <div className={`space-feedback ${selectedAnswer === question.answer ? "success" : "error"}`}>
              <h3>
                {selectedAnswer === question.answer
                  ? "🎉 Correct Answer!"
                  : "❌ Not quite!"}
              </h3>

              <p>
                Correct answer: <strong>{question.answer}</strong>
              </p>

              <div className="space-fact">
                🌟 Space Fact: {question.fact}
              </div>

              <button className="space-next-button" onClick={nextQuestion}>
                {currentQuestion === gameQuestions.length - 1
                  ? "🏁 Finish Mission"
                  : "Next Mission ➡️"}
              </button>
            </div>
          )}
        </div>

        <div className="space-footer">
          🌌 Keep exploring! The universe is full of wonders!
        </div>
      </div>
    </div>
  );
}

export default SpaceAdventure;
