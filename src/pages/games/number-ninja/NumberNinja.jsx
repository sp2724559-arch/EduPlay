import { saveGameResult } from "../../../services/gameProgress";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./NumberNinja.css";

const TOTAL_QUESTIONS = 10;

function createQuestion() {
  const operations = ["+", "-", "×", "÷"];
  const operation = operations[Math.floor(Math.random() * operations.length)];

  let a;
  let b;
  let answer;

  if (operation === "+") {
    a = Math.floor(Math.random() * 30) + 1;
    b = Math.floor(Math.random() * 30) + 1;
    answer = a + b;
  } else if (operation === "-") {
    a = Math.floor(Math.random() * 30) + 10;
    b = Math.floor(Math.random() * a);
    answer = a - b;
  } else if (operation === "×") {
    a = Math.floor(Math.random() * 12) + 1;
    b = Math.floor(Math.random() * 10) + 1;
    answer = a * b;
  } else {
    b = Math.floor(Math.random() * 10) + 1;
    answer = Math.floor(Math.random() * 10) + 1;
    a = b * answer;
  }

  const options = new Set([answer]);

  while (options.size < 4) {
    const difference = Math.floor(Math.random() * 11) - 5;
    const option = Math.max(0, answer + difference);

    options.add(option);
  }

  return {
    a,
    b,
    operation,
    answer,
    options: [...options].sort(() => Math.random() - 0.5),
  };
}

function NumberNinja() {
  const navigate = useNavigate();

  const [question, setQuestion] = useState(() => createQuestion());
  const [questionNumber, setQuestionNumber] = useState(1);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [gameOver, setGameOver] = useState(false);

  const handleAnswer = (answer) => {
    if (selectedAnswer !== null || gameOver) return;

    setSelectedAnswer(answer);

    if (answer === question.answer) {
      setScore((previousScore) => previousScore + 10);
    }
  };

  const handleNext = () => {
    if (questionNumber === TOTAL_QUESTIONS) {
        saveGameResult({
      gameId: "number-ninja",
      gameName: "Number Ninja",
      score: score,
      maxScore: 100
    });
      setGameOver(true);
      return;
    }

    setQuestion(createQuestion());
    setQuestionNumber((previous) => previous + 1);
    setSelectedAnswer(null);
  };

  const restartGame = () => {
    setQuestion(createQuestion());
    setQuestionNumber(1);
    setScore(0);
    setSelectedAnswer(null);
    setGameOver(false);
  };

  const progress = (questionNumber / TOTAL_QUESTIONS) * 100;

  if (gameOver) {
    return (
      <div className="ninja-page">
        <div className="ninja-result-card">
          <div className="ninja-result-icon">🏆</div>
          <h1>Mission Complete!</h1>
          <p>You finished all 10 maths questions.</p>

          <div className="ninja-final-score">
            <span>Your Score</span>
            <strong>{score} / 100</strong>
          </div>

          <p className="ninja-result-message">
            {score >= 80
              ? "Amazing work! You are a Maths Ninja! 🥷"
              : score >= 50
              ? "Great effort! Keep practising! ⭐"
              : "Good try! Every practice makes you stronger! 💪"}
          </p>

          <button className="ninja-primary-btn" onClick={restartGame}>
            🔄 Play Again
          </button>

          <button
            className="ninja-secondary-btn"
            onClick={() => navigate("/games")}
          >
            Back to Game Library
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="ninja-page">
      <div className="ninja-container">
        <button
          className="ninja-back-btn"
          onClick={() => navigate("/games")}
        >
          ← Back to Games
        </button>

        <div className="ninja-header">
          <div className="ninja-title-icon">🥷</div>
          <div>
            <h1>Number Ninja</h1>
            <p>Sharpen your maths skills!</p>
          </div>
        </div>

        <div className="ninja-stats">
          <div className="ninja-stat">
            <span>Question</span>
            <strong>{questionNumber} / {TOTAL_QUESTIONS}</strong>
          </div>

          <div className="ninja-stat">
            <span>⭐ Score</span>
            <strong>{score}</strong>
          </div>
        </div>

        <div className="ninja-progress-track">
          <div
            className="ninja-progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        <section className="ninja-question-card">
          <span className="ninja-question-label">SOLVE THIS QUESTION</span>

          <div className="ninja-question">
            {question.a} {question.operation} {question.b} = ?
          </div>

          <p className="ninja-instruction">
            Choose the correct answer below.
          </p>

          <div className="ninja-options">
            {question.options.map((option) => {
              let optionClass = "ninja-option";

              if (selectedAnswer !== null && option === question.answer) {
                optionClass += " correct";
              } else if (
                selectedAnswer === option &&
                selectedAnswer !== question.answer
              ) {
                optionClass += " incorrect";
              }

              return (
                <button
                  key={option}
                  className={optionClass}
                  onClick={() => handleAnswer(option)}
                  disabled={selectedAnswer !== null}
                >
                  {option}
                </button>
              );
            })}
          </div>

          {selectedAnswer !== null && (
            <div
              className={
                selectedAnswer === question.answer
                  ? "ninja-feedback correct-feedback"
                  : "ninja-feedback incorrect-feedback"
              }
            >
              {selectedAnswer === question.answer
                ? "🎉 Correct! You earned 10 points!"
                : `😊 Nice try! The correct answer is ${question.answer}.`}
            </div>
          )}

          {selectedAnswer !== null && (
            <button className="ninja-primary-btn" onClick={handleNext}>
              {questionNumber === TOTAL_QUESTIONS
                ? "See My Results"
                : "Next Question →"}
            </button>
          )}
        </section>

        <p className="ninja-footer">
          💡 Tip: Take your time and think carefully. You can do it!
        </p>
      </div>
    </div>
  );
}

export default NumberNinja;
