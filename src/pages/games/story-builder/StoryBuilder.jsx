import { saveGameResult } from "../../../services/gameProgress";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./StoryBuilder.css";

const story = {
  start: {
    title: "The Mystery of the Magic Forest",
    emoji: "🌳",
    text: "One sunny morning, Alex discovers a mysterious glowing map near a tree. The map shows a hidden treasure somewhere in the Magic Forest. Alex packs a bag and begins the adventure!",
    choices: [
      {
        text: "🦋 Follow the butterflies",
        next: "butterflies",
        points: 10
      },
      {
        text: "🌊 Follow the river",
        next: "river",
        points: 10
      }
    ]
  },

  butterflies: {
    title: "The Butterfly Path",
    emoji: "🦋",
    text: "Alex follows beautiful butterflies and discovers a talking rabbit sitting beside a magical flower. The rabbit says, 'I know where the treasure is! But first, help me find my lost carrot.'",
    choices: [
      {
        text: "🥕 Help the rabbit",
        next: "rabbit",
        points: 20
      },
      {
        text: "🗺️ Continue following the map",
        next: "map",
        points: 5
      }
    ]
  },

  river: {
    title: "The Whispering River",
    emoji: "🌊",
    text: "Alex reaches a sparkling river. A friendly turtle appears and offers to help cross. On the other side, Alex sees a mysterious cave.",
    choices: [
      {
        text: "🐢 Accept the turtle's help",
        next: "turtle",
        points: 20
      },
      {
        text: "🪵 Build a small wooden raft",
        next: "raft",
        points: 15
      }
    ]
  },

  rabbit: {
    title: "The Rabbit's Reward",
    emoji: "🐰",
    text: "Alex finds the rabbit's lost carrot under a bush. The rabbit is very happy and gives Alex a golden key. 'This key opens the treasure chest!'",
    choices: [
      {
        text: "🔑 Use the golden key at the cave",
        next: "treasure",
        points: 30
      }
    ]
  },

  map: {
    title: "The Hidden Trail",
    emoji: "🗺️",
    text: "Alex carefully follows the map and discovers a secret trail leading to an ancient tree. Behind the tree is a treasure chest!",
    choices: [
      {
        text: "🎁 Open the treasure chest",
        next: "treasure",
        points: 30
      }
    ]
  },

  turtle: {
    title: "The Turtle's Secret",
    emoji: "🐢",
    text: "The turtle safely carries Alex across the river. It reveals that a treasure chest is hidden inside the cave, guarded by a sleepy dragon.",
    choices: [
      {
        text: "🐉 Gently wake the dragon",
        next: "dragon",
        points: 20
      },
      {
        text: "🤫 Quietly enter the cave",
        next: "treasure",
        points: 25
      }
    ]
  },

  raft: {
    title: "The Raft Adventure",
    emoji: "🪵",
    text: "Alex builds a raft and successfully crosses the river. A cave appears between two giant rocks. Inside, something golden is shining!",
    choices: [
      {
        text: "✨ Explore the cave",
        next: "treasure",
        points: 25
      }
    ]
  },

  dragon: {
    title: "The Friendly Dragon",
    emoji: "🐉",
    text: "The dragon opens its eyes! But instead of being scary, it smiles. 'I have been protecting this treasure. You are brave and kind. It belongs to you!'",
    choices: [
      {
        text: "💎 Accept the treasure",
        next: "treasure",
        points: 30
      }
    ]
  },

  treasure: {
    title: "The Treasure of the Magic Forest",
    emoji: "💎",
    text: "Alex opens the chest! Inside are sparkling jewels, golden coins, magical books, and a note that says: 'The greatest treasure is kindness, courage, and curiosity.' Alex returns home as the hero of the Magic Forest!",
    choices: []
  }
};

function StoryBuilder() {
  const navigate = useNavigate();

  const [currentNode, setCurrentNode] = useState("start");
  const [stars, setStars] = useState(0);
  const [visitedNodes, setVisitedNodes] = useState(["start"]);

  const currentStory = story[currentNode];
  const isEnding = currentStory.choices.length === 0;

  
const handleChoice = (choice) => {
  const updatedStars = stars + choice.points;

  setStars(updatedStars);

  setVisitedNodes((previous) => [
    ...previous,
    choice.next
  ]);

  // Save score when the player reaches the ending
  if (choice.next === "treasure") {
    saveGameResult({
      gameId: "story-builder",
      gameName: "Story Builder",
      score: updatedStars,
      maxScore: 80
    });
  }

  setCurrentNode(choice.next);
};


  const restartStory = () => {
    setCurrentNode("start");
    setStars(0);
    setVisitedNodes(["start"]);
  };

  return (
    <div className="story-builder">
      <div className="story-container">

        {/* HEADER */}
        <header className="story-header">
          <button
            className="story-back-button"
            onClick={() => navigate("/games")}
          >
            ← Games
          </button>

          <div className="story-header-title">
            <span>📖</span>
            <h1>Story Builder</h1>
          </div>

          <div className="story-stars">
            ⭐ {stars}
          </div>
        </header>

        {/* PROGRESS */}
        <div className="story-progress">
          <div className="story-progress-info">
            <span>🗺️ Adventure Progress</span>
            <span>{visitedNodes.length} scenes explored</span>
          </div>

          <div className="story-progress-track">
            <div
              className="story-progress-fill"
              style={{
                width: `${Math.min(visitedNodes.length * 20, 100)}%`
              }}
            />
          </div>
        </div>

        {/* STORY CARD */}
        <div className="story-card">

          <div className="story-illustration">
            {currentStory.emoji}
          </div>

          <div className="story-scene-label">
            {isEnding ? "🏆 FINAL CHAPTER" : "✨ YOUR ADVENTURE"}
          </div>

          <h2>{currentStory.title}</h2>

          <p className="story-text">
            {currentStory.text}
          </p>

          {/* CHOICES */}
          {!isEnding && (
            <>
              <h3 className="story-choice-heading">
                What should Alex do next?
              </h3>

              <div className="story-choices">
                {currentStory.choices.map((choice, index) => (
                  <button
                    key={index}
                    className="story-choice-button"
                    onClick={() => handleChoice(choice)}
                  >
                    {choice.text}
                    <span className="story-choice-points">
                      +{choice.points} ⭐
                    </span>
                  </button>
                ))}
              </div>
            </>
          )}

          {/* ENDING */}
          {isEnding && (
            <div className="story-ending">
              <div className="story-ending-trophy">🏆</div>

              <h3>Adventure Completed!</h3>

              <p>
                You helped Alex complete the Magic Forest adventure.
                Every choice made the story special!
              </p>

              <div className="story-total-stars">
                ⭐ Total Stars: {stars}
              </div>

              <button
                className="story-replay-button"
                onClick={restartStory}
              >
                🔄 Start a New Adventure
              </button>

              <button
                className="story-library-button"
                onClick={() => navigate("/games")}
              >
                🎮 Back to Game Library
              </button>
            </div>
          )}
        </div>

        {/* FOOTER */}
        <div className="story-footer">
          🌈 Every choice creates a new adventure!
        </div>

      </div>
    </div>
  );
}

export default StoryBuilder;
