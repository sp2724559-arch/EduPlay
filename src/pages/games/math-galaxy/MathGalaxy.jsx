import { saveGameResult } from "../../../services/gameProgress";
import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import "./MathGalaxy.css";

const questions = [
  // 🟢 EASY LEVEL
  { question: "12 + 8 = ?", answer: 20, hint: "Add twelve and eight together.", level: "Easy" },
  { question: "25 - 9 = ?", answer: 16, hint: "Subtract nine from twenty-five.", level: "Easy" },
  { question: "7 + 15 = ?", answer: 22, hint: "Add seven and fifteen.", level: "Easy" },
  { question: "30 - 12 = ?", answer: 18, hint: "Take twelve away from thirty.", level: "Easy" },

  // 🔵 MEDIUM LEVEL
  { question: "6 × 7 = ?", answer: 42, hint: "Add six seven times.", level: "Medium" },
  { question: "48 ÷ 6 = ?", answer: 8, hint: "How many groups of six make forty-eight?", level: "Medium" },
  { question: "9 × 8 = ?", answer: 72, hint: "Nine groups of eight.", level: "Medium" },

  // 🔴 HARD LEVEL
  { question: "15 + 6 × 3 = ?", answer: 33, hint: "Remember: multiply before adding.", level: "Hard" },
  { question: "(40 ÷ 5) + 17 = ?", answer: 25, hint: "First divide forty by five.", level: "Hard" },
  { question: "100 - (8 × 9) = ?", answer: 28, hint: "Multiply eight and nine first.", level: "Hard" }
];

const getLevel = (index) => {
  if (index < 4) return "Easy";
  if (index < 7) return "Medium";
  return "Hard";
};

const getLevelEmoji = (level) => {
  if (level === "Easy") return "🟢";
  if (level === "Medium") return "🔵";
  return "🔴";
};

function createOptions(answer) {
  const options = new Set([answer]);

  while (options.size < 4) {
    const offset = Math.floor(Math.random() * 10) + 1;
    const randomAnswer = Math.random() < 0.5
      ? answer + offset
      : Math.max(0, answer - offset);

    options.add(randomAnswer);
  }

  return [...options].sort(() => Math.random() - 0.5);
}

function MathGalaxy() {
  const navigate = useNavigate();

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [finished, setFinished] = useState(false);

  const question = questions[currentQuestion];
  const level = getLevel(currentQuestion);
  const options = useMemo(
  () => createOptions(question.answer),
  [currentQuestion]
);

  const handleAnswer = (option) => {
    if (answered) return;

    setSelectedAnswer(option);
    setAnswered(true);

    if (option === question.answer) {
      setScore((previous) => previous + 10);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion === questions.length - 1) {
        saveGameResult({
    gameId: "math-galaxy",
    gameName: "Math Galaxy",
    score: score,
    maxScore: 100
  });

      setFinished(true);
      return;
    }

    setCurrentQuestion((previous) => previous + 1);
    setSelectedAnswer(null);
    setAnswered(false);
    setShowHint(false);
  };

  const restartGame = () => {
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setAnswered(false);
    setShowHint(false);
    setFinished(false);
  };

  const getOptionClass = (option) => {
    if (!answered) return "galaxy-option";

    if (option === question.answer) {
      return "galaxy-option correct";
    }

    if (option === selectedAnswer) {
      return "galaxy-option wrong";
    }

    return "galaxy-option";
  };

  // 🏆 RESULT SCREEN
  if (finished) {
    return (
      <div className="math-galaxy">
        <div className="galaxy-result">
          <div className="galaxy-result-emoji">
            {score >= 80 ? "🏆" : score >= 50 ? "🚀" : "🌟"}
          </div>

          <h1>Galaxy Mission Completed!</h1>
          <p>You travelled through the Math Galaxy!</p>

          <div className="galaxy-final-score">
            <span>Total Stars Collected</span>
            <strong>⭐ {score} / 100</strong>
          </div>

          <div className="galaxy-result-message">
            {score >= 80
              ? "Amazing! You are a Math Galaxy Champion! 🪐"
              : score >= 50
              ? "Great work! Keep practising your math skills! 🚀"
              : "Keep trying! Every mission makes you smarter! 🌟"}
          </div>

          <div className="galaxy-result-buttons">
            <button onClick={restartGame}>
              🔄 Play Again
            </button>

            <button onClick={() => navigate("/games")}>
              🎮 Game Library
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 🎮 GAME SCREEN
  return (
    <div className="math-galaxy">
      <div className="galaxy-container">

        {/* HEADER */}
        <div className="galaxy-header">
          <button
            className="galaxy-back"
            onClick={() => navigate("/games")}
          >
            ← Games
          </button>

          <div className="galaxy-title">
            <span>🌌</span>
            <h1>Math Galaxy</h1>
          </div>

          <div className="galaxy-score">
            ⭐ {score}
          </div>
        </div>

        {/* LEVEL */}
        <div className={`galaxy-level level-${level.toLowerCase()}`}>
          {getLevelEmoji(level)} {level} Level
        </div>

        {/* PROGRESS */}
        <div className="galaxy-progress-section">
          <div className="galaxy-progress-info">
            <span>🚀 Galaxy Progress</span>
            <span>
              {currentQuestion + 1} / {questions.length}
            </span>
          </div>

          <div className="galaxy-progress-bar">
            <div
              className="galaxy-progress-fill"
              style={{
                width: `${((currentQuestion + 1) / questions.length) * 100}%`
              }}
            />
          </div>
        </div>

        {/* QUESTION CARD */}
        <div className="galaxy-question-card">
          <div className="galaxy-question-number">
            🪐 Mission {currentQuestion + 1}
          </div>

          <h2>{question.question}</h2>

          {/* OPTIONS */}
          <div className="galaxy-options">
            {options.map((option) => (
              <button
                key={option}
                className={getOptionClass(option)}
                disabled={answered}
                onClick={() => handleAnswer(option)}
              >
                {option}
              </button>
            ))}
          </div>

          {/* HINT */}
          {!answered && (
            <button
              className="galaxy-hint-button"
              onClick={() => setShowHint(!showHint)}
            >
              💡 {showHint ? "Hide Hint" : "Show Hint"}
            </button>
          )}

          {showHint && !answered && (
            <div className="galaxy-hint">
              💡 {question.hint}
            </div>
          )}

          {/* FEEDBACK */}
          {answered && (
            <div
              className={`galaxy-feedback ${
                selectedAnswer === question.answer ? "success" : "error"
              }`}
            >
              <h3>
                {selectedAnswer === question.answer
                  ? "🎉 Correct! +10 Stars"
                  : "❌ Incorrect Answer"}
              </h3>

              <p>
                Correct answer: <strong>{question.answer}</strong>
              </p>

              <div className="galaxy-explanation">
                🧠 Remember to practise your calculations!
              </div>

              <button
                className="galaxy-next-button"
                onClick={nextQuestion}
              >
                {currentQuestion === questions.length - 1
                  ? "🏁 Finish Galaxy"
                  : "Next Mission ➡️"}
              </button>
            </div>
          )}
        </div>

        {/* FOOTER */}
        <div className="galaxy-footer">
          🌠 Solve problems, collect stars and conquer the galaxy!
        </div>

      </div>
    </div>
  );
}

export default MathGalaxy;
