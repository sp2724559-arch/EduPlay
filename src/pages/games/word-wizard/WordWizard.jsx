import { saveGameResult } from "../../../services/gameProgress";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./WordWizard.css";

const questions = [
  {
    word: "Brave",
    meaning: "Not afraid of danger",
    options: ["Lazy", "Not afraid of danger", "Sleepy", "Angry"],
  },
  {
    word: "Ancient",
    meaning: "Very old",
    options: ["Very new", "Very fast", "Very old", "Very small"],
  },
  {
    word: "Gigantic",
    meaning: "Extremely large",
    options: ["Extremely large", "Very quiet", "Very short", "Very weak"],
  },
  {
    word: "Curious",
    meaning: "Wanting to learn or know something",
    options: [
      "Feeling tired",
      "Wanting to learn or know something",
      "Being angry",
      "Feeling hungry",
    ],
  },
  {
    word: "Honest",
    meaning: "Always telling the truth",
    options: [
      "Always telling the truth",
      "Being very loud",
      "Running quickly",
      "Feeling nervous",
    ],
  },
  {
    word: "Tiny",
    meaning: "Very small",
    options: ["Very heavy", "Very tall", "Very small", "Very bright"],
  },
  {
    word: "Rapid",
    meaning: "Very fast",
    options: ["Very slow", "Very fast", "Very weak", "Very old"],
  },
  {
    word: "Delicious",
    meaning: "Having a very pleasant taste",
    options: [
      "Very cold",
      "Very noisy",
      "Having a very pleasant taste",
      "Very difficult",
    ],
  },
  {
    word: "Protect",
    meaning: "To keep someone or something safe",
    options: [
      "To make something dirty",
      "To keep someone or something safe",
      "To throw something away",
      "To break something",
    ],
  },
  {
    word: "Explore",
    meaning: "To travel around and discover new things",
    options: [
      "To stay asleep",
      "To forget something",
      "To travel around and discover new things",
      "To stop working",
    ],
  },
];

function WordWizard() {
  const navigate = useNavigate();

  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [gameFinished, setGameFinished] = useState(false);

  const currentQuestion = questions[questionIndex];

  const handleAnswer = (option) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(option);

    if (option === currentQuestion.meaning) {
      setScore((previous) => previous + 10);
    }
  };

  const handleNext = () => {
    if (questionIndex === questions.length - 1) {
        saveGameResult({
    gameId: "word-wizard",
    gameName: "Word Wizard",
    score: score,
    maxScore: 100
  });
      setGameFinished(true);
      return;
    }

    setQuestionIndex((previous) => previous + 1);
    setSelectedAnswer(null);
  };

  const restartGame = () => {
    setQuestionIndex(0);
    setScore(0);
    setSelectedAnswer(null);
    setGameFinished(false);
  };

  const progress = ((questionIndex + 1) / questions.length) * 100;

  if (gameFinished) {
    return (
      <div className="word-wizard-page">
        <div className="word-wizard-result">
          <div className="wizard-trophy">🏆</div>
          <h1>Spellbinding Work!</h1>
          <p>You completed all the vocabulary questions!</p>

          <div className="wizard-final-score">
            <span>Your Score</span>
            <strong>{score} / 100</strong>
          </div>

          <div className="wizard-result-message">
            {score >= 80
              ? "Amazing! You are a Word Wizard! 🪄"
              : score >= 50
              ? "Great job! Your vocabulary is growing! 📚"
              : "Keep learning new words. You can do it! 💪"}
          </div>

          <button className="wizard-primary-btn" onClick={restartGame}>
            🔄 Play Again
          </button>

          <button
            className="wizard-secondary-btn"
            onClick={() => navigate("/games")}
          >
            Back to Game Library
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="word-wizard-page">
      <div className="word-wizard-container">
        <button
          className="wizard-back-btn"
          onClick={() => navigate("/games")}
        >
          ← Back to Games
        </button>

        <div className="wizard-header">
          <div className="wizard-icon">🧙‍♂️</div>
          <div>
            <h1>Word Wizard</h1>
            <p>Discover magical new words!</p>
          </div>
        </div>

        <div className="wizard-stats">
          <div className="wizard-stat">
            <span>Question</span>
            <strong>{questionIndex + 1} / {questions.length}</strong>
          </div>

          <div className="wizard-stat">
            <span>⭐ Score</span>
            <strong>{score}</strong>
          </div>
        </div>

        <div className="wizard-progress-track">
          <div
            className="wizard-progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        <section className="wizard-question-card">
          <span className="wizard-question-label">WHAT DOES THIS WORD MEAN?</span>

          <h2 className="wizard-word">{currentQuestion.word}</h2>

          <p className="wizard-instruction">
            Choose the correct meaning.
          </p>

          <div className="wizard-options">
            {currentQuestion.options.map((option, index) => {
              let className = "wizard-option";

              if (selectedAnswer !== null) {
                if (option === currentQuestion.meaning) {
                  className += " wizard-correct";
                } else if (option === selectedAnswer) {
                  className += " wizard-incorrect";
                }
              }

              return (
                <button
                  key={index}
                  className={className}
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
                selectedAnswer === currentQuestion.meaning
                  ? "wizard-feedback wizard-feedback-correct"
                  : "wizard-feedback wizard-feedback-incorrect"
              }
            >
              {selectedAnswer === currentQuestion.meaning
                ? "🎉 Correct! You earned 10 points!"
                : `😊 Good try! The correct meaning is: ${currentQuestion.meaning}`}
            </div>
          )}

          {selectedAnswer !== null && (
            <button className="wizard-primary-btn" onClick={handleNext}>
              {questionIndex === questions.length - 1
                ? "See My Results"
                : "Next Question →"}
            </button>
          )}
        </section>

        <p className="wizard-footer">
          💡 Tip: Learning one new word every day makes you smarter!
        </p>
      </div>
    </div>
  );
}

export default WordWizard;
