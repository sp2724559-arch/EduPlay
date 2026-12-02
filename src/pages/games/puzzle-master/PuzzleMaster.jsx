import { saveGameResult } from "../../../services/gameProgress";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./PuzzleMaster.css";

const puzzles = [
  {
    type: "Number Pattern",
    icon: "🔢",
    question: "What comes next in this sequence?",
    puzzle: "2, 4, 6, 8, ?",
    options: ["9", "12", "10", "14"],
    answer: "10",
    hint: "Each number increases by 2.",
  },
  {
    type: "Shape Pattern",
    icon: "🔷",
    question: "Which shape comes next?",
    puzzle: "🔴 🔵 🔴 🔵 ?",
    options: ["🟢", "🔴", "🔵", "🟡"],
    answer: "🔴",
    hint: "The two colors keep repeating.",
  },
  {
    type: "Logic Puzzle",
    icon: "🧠",
    question: "Which one does NOT belong?",
    puzzle: "🍎  🍌  🍇  🚗",
    options: ["Apple", "Banana", "Grapes", "Car"],
    answer: "Car",
    hint: "Three are fruits. One is used for transportation.",
  },
  {
    type: "Number Pattern",
    icon: "🔢",
    question: "Find the missing number.",
    puzzle: "5, 10, 15, 20, ?",
    options: ["22", "25", "30", "24"],
    answer: "25",
    hint: "Add 5 each time.",
  },
  {
    type: "Animal Logic",
    icon: "🐾",
    question: "Which animal can fly?",
    puzzle: "Choose the flying animal.",
    options: ["Elephant", "Tiger", "Penguin", "Eagle"],
    answer: "Eagle",
    hint: "It has wings and can fly high in the sky.",
  },
  {
    type: "Odd One Out",
    icon: "🎯",
    question: "Which number is different?",
    puzzle: "3, 6, 9, 12, 14",
    options: ["6", "9", "12", "14"],
    answer: "14",
    hint: "All the others are multiples of 3.",
  },
  {
    type: "Math Logic",
    icon: "🧮",
    question: "If 2 cats catch 2 mice in 2 minutes, how many mice can 4 cats catch in 2 minutes?",
    puzzle: "🐱🐱 → 🐭🐭",
    options: ["2", "4", "6", "8"],
    answer: "4",
    hint: "Twice as many cats can catch twice as many mice in the same time.",
  },
  {
    type: "Shape Logic",
    icon: "🔺",
    question: "How many sides does a hexagon have?",
    puzzle: "⬡",
    options: ["4", "5", "6", "8"],
    answer: "6",
    hint: "A hexagon has more sides than a pentagon but fewer than an octagon.",
  },
  {
    type: "Number Pattern",
    icon: "🌟",
    question: "What number is missing?",
    puzzle: "1, 1, 2, 3, 5, 8, ?",
    options: ["11", "12", "13", "15"],
    answer: "13",
    hint: "Add the previous two numbers to get the next number.",
  },
  {
    type: "Brain Teaser",
    icon: "🤔",
    question: "You have 3 apples and take away 2. How many apples do you have?",
    puzzle: "🍎 🍎 🍎",
    options: ["1", "2", "3", "0"],
    answer: "2",
    hint: "You took 2 apples, so those 2 apples are now yours.",
  },
];

function PuzzleMaster() {
  const navigate = useNavigate();

  const [puzzleIndex, setPuzzleIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [finished, setFinished] = useState(false);

  const currentPuzzle = puzzles[puzzleIndex];

  const handleAnswer = (option) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(option);

    if (option === currentPuzzle.answer) {
      setScore((previous) => previous + 10);
    }
  };

  const nextPuzzle = () => {
    if (puzzleIndex === puzzles.length - 1) {
        saveGameResult({
    gameId: "puzzle-master",
    gameName: "Puzzle Master",
    score: score,
    maxScore: 100
  });
      setFinished(true);
      return;
    }

    setPuzzleIndex((previous) => previous + 1);
    setSelectedAnswer(null);
    setShowHint(false);
  };

  const restartGame = () => {
    setPuzzleIndex(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowHint(false);
    setFinished(false);
  };

  const progress = ((puzzleIndex + 1) / puzzles.length) * 100;

  if (finished) {
    return (
      <div className="puzzle-page">
        <div className="puzzle-result-card">
          <div className="puzzle-result-icon">🏆</div>

          <h1>Brain Champion!</h1>

          <p>You solved all the puzzles!</p>

          <div className="puzzle-score-box">
            <span>Your Final Score</span>
            <strong>{score} / 100</strong>
          </div>

          <div className="puzzle-result-message">
            {score >= 80
              ? "Amazing! Your brain is super powerful! 🧠✨"
              : score >= 50
              ? "Great work! Keep solving and keep growing! 🌟"
              : "Good effort! Practice makes you a puzzle master! 💪"}
          </div>

          <button className="puzzle-primary-btn" onClick={restartGame}>
            🔄 Play Again
          </button>

          <button
            className="puzzle-secondary-btn"
            onClick={() => navigate("/games")}
          >
            Back to Game Library
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="puzzle-page">
      <div className="puzzle-container">

        <button
          className="puzzle-back-btn"
          onClick={() => navigate("/games")}
        >
          ← Back to Games
        </button>

        <div className="puzzle-header">
          <div className="puzzle-header-icon">🧩</div>
          <div>
            <h1>Puzzle Master</h1>
            <p>Challenge your brain and solve puzzles!</p>
          </div>
        </div>

        <div className="puzzle-stats">
          <div className="puzzle-stat-box">
            <span>Puzzle</span>
            <strong>{puzzleIndex + 1} / {puzzles.length}</strong>
          </div>

          <div className="puzzle-stat-box">
            <span>⭐ Score</span>
            <strong>{score}</strong>
          </div>
        </div>

        <div className="puzzle-progress-track">
          <div
            className="puzzle-progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        <section className="puzzle-question-card">

          <div className="puzzle-type">
            {currentPuzzle.icon} {currentPuzzle.type}
          </div>

          <h2>{currentPuzzle.question}</h2>

          <div className="puzzle-display">
            {currentPuzzle.puzzle}
          </div>

          <p className="puzzle-instruction">
            Select the correct answer below.
          </p>

          <div className="puzzle-options">
            {currentPuzzle.options.map((option, index) => {
              let className = "puzzle-option";

              if (selectedAnswer !== null) {
                if (option === currentPuzzle.answer) {
                  className += " puzzle-correct";
                } else if (option === selectedAnswer) {
                  className += " puzzle-incorrect";
                }
              }

              return (
                <button
                  key={index}
                  className={className}
                  disabled={selectedAnswer !== null}
                  onClick={() => handleAnswer(option)}
                >
                  {option}
                </button>
              );
            })}
          </div>

          <button
            className="puzzle-hint-btn"
            onClick={() => setShowHint(!showHint)}
          >
            💡 {showHint ? "Hide Hint" : "Need a Hint?"}
          </button>

          {showHint && (
            <div className="puzzle-hint-box">
              {currentPuzzle.hint}
            </div>
          )}

          {selectedAnswer !== null && (
            <div
              className={
                selectedAnswer === currentPuzzle.answer
                  ? "puzzle-feedback puzzle-feedback-correct"
                  : "puzzle-feedback puzzle-feedback-wrong"
              }
            >
              {selectedAnswer === currentPuzzle.answer
                ? "🎉 Fantastic! You got it right! +10 points"
                : `😊 Good try! The correct answer is ${currentPuzzle.answer}.`}
            </div>
          )}

          {selectedAnswer !== null && (
            <button
              className="puzzle-primary-btn"
              onClick={nextPuzzle}
            >
              {puzzleIndex === puzzles.length - 1
                ? "Finish Game 🏆"
                : "Next Puzzle →"}
            </button>
          )}
        </section>

        <p className="puzzle-footer">
          🧠 Every puzzle you solve makes your brain stronger!
        </p>

      </div>
    </div>
  );
}

export default PuzzleMaster;
