
import { useState } from "react";
import { getOfflineBuddyReply } from "../../services/buddyOfflineService";
import { useNavigate } from "react-router-dom";
import "./BuddyAssistant.css";

function BuddyAssistant() {
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);

  const suggestions = [
    "Help me with maths 🧮",
    "Tell me a science fact 🔬",
    "Give me a fun quiz 🎯",
    "Tell me an educational story 📖",
    "Recommend a game 🎮",
  ];

  const games = {
    "number ninja": "/games/number-ninja",
    "math galaxy": "/games/math-galaxy",
    "science explorer": "/games/science-explorer",
    "word wizard": "/games/word-wizard",
    "animal kingdom": "/games/animal-kingdom",
    "space adventure": "/games/space-adventure",
    "story builder": "/games/story-builder",
    "puzzle master": "/games/puzzle-master",
  };

  const addMessage = (text, sender) => {
    setMessages((previous) => [
      ...previous,
      {
        id: Date.now() + Math.random(),
        text,
        sender,
      },
    ]);
  };

  // Detect commands to open games
  const getGameCommand = (input) => {
    const text = input.toLowerCase().trim();

    for (const game in games) {
      if (
        text.includes("open " + game) ||
        text.includes("play " + game)
      ) {
        return {
          name: game,
          route: games[game],
        };
      }
    }

    return null;
  };

  // Send message to AI backend
  const handleSend = async (customMessage) => {
    const trimmedMessage = (customMessage ?? message).trim();

    if (!trimmedMessage || isTyping) return;

    addMessage(trimmedMessage, "user");
    setMessage("");
    setIsTyping(true);

    // Check whether the user wants to open a game
    const gameCommand = getGameCommand(trimmedMessage);

    if (gameCommand) {
      setIsTyping(false);

      addMessage(
        `Let's go! Opening ${gameCommand.name
          .split(" ")
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join(" ")}! 🎮`,
        "buddy"
      );

      setTimeout(() => {
        setIsOpen(false);
        navigate(gameCommand.route);
      }, 700);

      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: trimmedMessage,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to contact Buddy.");
      }

      addMessage(
        data.reply || "I couldn't generate a response. Try again!",
        "buddy"
      );
    } 
   catch (error) {
  console.error("Buddy AI connection failed:", error);

  const offlineReply = getOfflineBuddyReply(trimmedMessage);

  addMessage(offlineReply, "buddy");
}
   finally {
      setIsTyping(false);
    }
  };

  const handleSuggestion = (suggestion) => {
    handleSend(suggestion);
  };

  const handleClearChat = () => {
    setMessages([]);
    setIsTyping(false);
    setMessage("");
  };

  return (
    <div className="buddy-container">
      {/* Floating Buddy Button */}
      {!isOpen && (
        <button
          className="buddy-floating-button"
          onClick={() => setIsOpen(true)}
          aria-label="Open Buddy AI assistant"
        >
          <span className="buddy-avatar">🤖</span>
          <span className="buddy-notification"></span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <section className="buddy-chat-window">
          {/* Header */}
          <header className="buddy-header">
            <div className="buddy-header-info">
              <div className="buddy-header-avatar">🤖</div>

              <div>
                <h3>Buddy AI</h3>
                <span className="buddy-status">
                  Your learning friend ✨
                </span>
              </div>
            </div>

            <div className="buddy-header-actions">
              <button
                className="buddy-clear-button"
                onClick={handleClearChat}
                title="Clear chat"
              >
                🗑️
              </button>

              <button
                className="buddy-close-button"
                onClick={() => setIsOpen(false)}
                aria-label="Close Buddy"
              >
                ✕
              </button>
            </div>
          </header>

          {/* Chat Body */}
          <div className="buddy-chat-body">
            {/* Welcome */}
            {messages.length === 0 && (
              <div className="buddy-welcome">
                <div className="buddy-large-avatar">🤖</div>

                <h3>Hey there, Explorer! 👋</h3>

                <p>
                  I'm Buddy! Your personal learning friend.
                  Ask me questions and let's discover
                  something amazing together!
                </p>
              </div>
            )}

            {/* Suggestions */}
            {messages.length === 0 && (
              <div className="buddy-suggestions">
                <strong>What would you like to learn?</strong>

                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    className="buddy-suggestion-button"
                    onClick={() => handleSuggestion(suggestion)}
                    disabled={isTyping}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}

            {/* Messages */}
            <div className="buddy-messages">
              {messages.map((item) => (
                <div
                  key={item.id}
                  className={`buddy-message ${item.sender}`}
                >
                  {item.text}
                </div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <div className="buddy-message buddy typing">
                  Buddy is thinking... 🤔
                </div>
              )}
            </div>
          </div>

          {/* Input */}
          <div className="buddy-input-area">
            <input
              type="text"
              placeholder="Ask Buddy something..."
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  handleSend();
                }
              }}
              aria-label="Message Buddy"
              disabled={isTyping}
            />

            <button
              onClick={() => handleSend()}
              disabled={!message.trim() || isTyping}
              aria-label="Send message"
            >
              ➤
            </button>
          </div>

          {/* Footer */}
          <div className="buddy-footer">
            Buddy AI · Learning made fun! 💜
          </div>
        </section>
      )}
    </div>
  );
}

export default BuddyAssistant;
