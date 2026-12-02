import { saveGameResult } from "../../../services/gameProgress";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AnimalKingdom.css";

const animalQuestions = [
  {
    category: "Animal Identification",
    icon: "🦁",
    question: "Which animal is known as the King of the Jungle?",
    display: "🦁 🐯 🐘 🦒",
    options: ["Elephant", "Lion", "Giraffe", "Zebra"],
    answer: "Lion",
    hint: "This animal has a mane and a powerful roar.",
    fact: "Lions live in groups called prides.",
  },
  {
    category: "Animal Habitat",
    icon: "🐧",
    question: "Where do polar bears naturally live?",
    display: "❄️ 🐻‍❄️ ❄️",
    options: ["Antarctica", "The Arctic", "Rainforest", "Desert"],
    answer: "The Arctic",
    hint: "Their home is around the North Pole.",
    fact: "Polar bears are excellent swimmers and live in the Arctic region.",
  },
  {
    category: "Animal Food",
    icon: "🐼",
    question: "What does a giant panda mainly eat?",
    display: "🐼 🎋",
    options: ["Fish", "Meat", "Bamboo", "Grasshoppers"],
    answer: "Bamboo",
    hint: "It loves eating tall green stalks.",
    fact: "Giant pandas eat large amounts of bamboo every day.",
  },
  {
    category: "Animal Facts",
    icon: "🐬",
    question: "Which animal uses echolocation to find objects underwater?",
    display: "🌊 🐬 🌊",
    options: ["Dolphin", "Cow", "Rabbit", "Camel"],
    answer: "Dolphin",
    hint: "It makes sounds and listens for echoes.",
    fact: "Dolphins use sound echoes to help navigate and locate prey.",
  },
  {
    category: "Animal Habitat",
    icon: "🐪",
    question: "Which animal is well adapted to living in the desert?",
    display: "🏜️ ☀️",
    options: ["Penguin", "Camel", "Frog", "Polar Bear"],
    answer: "Camel",
    hint: "It can travel across hot, dry areas.",
    fact: "Camels have adaptations that help them survive in dry environments.",
  },
  {
    category: "Animal Identification",
    icon: "🦒",
    question: "Which animal has the longest neck?",
    display: "🌳 🦒 🌳",
    options: ["Horse", "Deer", "Giraffe", "Tiger"],
    answer: "Giraffe",
    hint: "It reaches leaves high up in trees.",
    fact: "Giraffes use their long necks to reach food high above the ground.",
  },
  {
    category: "Animal Food",
    icon: "🐸",
    question: "What does a frog commonly eat?",
    display: "🐸 🦟",
    options: ["Grass", "Insects", "Seeds", "Bamboo"],
    answer: "Insects",
    hint: "It often catches small flying creatures with its tongue.",
    fact: "Many frogs catch insects using their long, sticky tongues.",
  },
  {
    category: "Animal Facts",
    icon: "🐙",
    question: "How many arms does an octopus have?",
    display: "🐙",
    options: ["4", "6", "8", "10"],
    answer: "8",
    hint: "It has more arms than a crab has legs.",
    fact: "An octopus has eight arms with suckers.",
  },
  {
    category: "Animal Habitat",
    icon: "🐒",
    question: "Where do monkeys commonly live?",
    display: "🌴 🐒 🌴",
    options: ["Ocean", "Trees and forests", "Icebergs", "Underground only"],
    answer: "Trees and forests",
    hint: "Many monkeys climb and live in places with lots of trees.",
    fact: "Many monkey species spend much of their time in trees.",
  },
  {
    category: "Animal Identification",
    icon: "🐘",
    question: "Which animal has the largest ears among these animals?",
    display: "🐘 🐰 🐱 🐻",
    options: ["Cat", "Rabbit", "Elephant", "Bear"],
    answer: "Elephant",
    hint: "Its big ears help it release body heat.",
    fact: "Elephants use their large ears for hearing and temperature regulation.",
  },
];

function AnimalKingdom() {
  const navigate = useNavigate();

  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [gameFinished, setGameFinished] = useState(false);

  const currentQuestion = animalQuestions[questionIndex];

  const handleAnswer = (option) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(option);

    if (option === currentQuestion.answer) {
      setScore((previous) => previous + 10);
    }
  };

  const nextQuestion = () => {
    if (questionIndex === animalQuestions.length - 1) {
        saveGameResult({
    gameId: "animal-kingdom",
    gameName: "Animal Kingdom",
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
    ((questionIndex + 1) / animalQuestions.length) * 100;

  if (gameFinished) {
    return (
      <div className="animal-page">
        <div className="animal-result-card">
          <div className="animal-result-icon">🏆</div>

          <h1>Wildlife Champion!</h1>

          <p>You completed your animal adventure!</p>

          <div className="animal-score-box">
            <span>Your Final Score</span>
            <strong>{score} / 100</strong>
          </div>

          <div className="animal-result-message">
            {score >= 80
              ? "Amazing! You are an Animal Expert! 🐾"
              : score >= 50
              ? "Great explorer! You know lots about animals! 🌟"
              : "Nice try! Keep discovering amazing animals! 🐾"}
          </div>

          <button className="animal-primary-btn" onClick={restartGame}>
            🔄 Explore Again
          </button>

          <button
            className="animal-secondary-btn"
            onClick={() => navigate("/games")}
          >
            Back to Game Library
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="animal-page">
      <div className="animal-container">

        <button
          className="animal-back-btn"
          onClick={() => navigate("/games")}
        >
          ← Back to Games
        </button>

        <div className="animal-header">
          <div className="animal-header-icon">🐾</div>

          <div>
            <h1>Animal Kingdom</h1>
            <p>Discover amazing animals around the world!</p>
          </div>
        </div>

        <div className="animal-stats">
          <div className="animal-stat">
            <span>Question</span>
            <strong>
              {questionIndex + 1} / {animalQuestions.length}
            </strong>
          </div>

          <div className="animal-stat">
            <span>⭐ Score</span>
            <strong>{score}</strong>
          </div>
        </div>

        <div className="animal-progress-track">
          <div
            className="animal-progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        <section className="animal-question-card">

          <div className="animal-category">
            {currentQuestion.icon} {currentQuestion.category}
          </div>

          <h2>{currentQuestion.question}</h2>

          <div className="animal-display">
            {currentQuestion.display}
          </div>

          <p className="animal-instruction">
            Choose the correct answer.
          </p>

          <div className="animal-options">
            {currentQuestion.options.map((option, index) => {
              let className = "animal-option";

              if (selectedAnswer !== null) {
                if (option === currentQuestion.answer) {
                  className += " animal-correct";
                } else if (option === selectedAnswer) {
                  className += " animal-incorrect";
                }
              }

              return (
                <button
                  key={index}
                  className={className}
                  disabled={selectedAnswer !== null}
                  onClick={() => handleAnswer(option)}
                >
                  <span className="animal-option-letter">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span>{option}</span>
                </button>
              );
            })}
          </div>

          <button
            className="animal-hint-btn"
            onClick={() => setShowHint(!showHint)}
          >
            💡 {showHint ? "Hide Hint" : "Need a Hint?"}
          </button>

          {showHint && (
            <div className="animal-hint-box">
              💡 {currentQuestion.hint}
            </div>
          )}

          {selectedAnswer !== null && (
            <div
              className={
                selectedAnswer === currentQuestion.answer
                  ? "animal-feedback animal-feedback-correct"
                  : "animal-feedback animal-feedback-wrong"
              }
            >
              {selectedAnswer === currentQuestion.answer
                ? `🎉 Correct! +10 points. ${currentQuestion.fact}`
                : `😊 Good try! Correct answer: ${currentQuestion.answer}. ${currentQuestion.fact}`}
            </div>
          )}

          {selectedAnswer !== null && (
            <button
              className="animal-primary-btn"
              onClick={nextQuestion}
            >
              {questionIndex === animalQuestions.length - 1
                ? "Finish Adventure 🏆"
                : "Next Question →"}
            </button>
          )}

        </section>

        <p className="animal-footer">
          🌍 Be kind to animals and help protect their habitats!
        </p>

      </div>
    </div>
  );
}

export default AnimalKingdom;
