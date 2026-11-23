
import { useState } from "react";
import "./BuddyAssistant.css";

function BuddyAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const suggestions = [
    "Help me with maths 🧮",
    "Tell me a science fact 🔬",
    "Give me a fun quiz 🎯",
    "Tell me an educational story 📖",
  ];

  const handleSend = () => {
    const trimmedMessage = message.trim();

    if (!trimmedMessage) return;

    setMessages((previous) => [
      ...previous,
      {
        id: Date.now(),
        text: trimmedMessage,
        sender: "user",
      },
      {
        id: Date.now() + 1,
        text:
          "Great question! I'm still in preview mode. My real AI learning capabilities will be connected in a later development phase. 🤖",
        sender: "buddy",
      },
    ]);

    setMessage("");
  };

  const handleSuggestion = (suggestion) => {
    setMessage(suggestion);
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

      {/* Buddy Chat Window */}

      {isOpen && (
        <section className="buddy-chat-window">

          {/* Header */}

          <header className="buddy-header">

            <div className="buddy-header-info">
              <div className="buddy-header-avatar">
                🤖
              </div>

              <div>
                <h3>Buddy AI</h3>
                <span className="buddy-status">
                  Your learning friend
                </span>
              </div>
            </div>

            <button
              className="buddy-close-button"
              onClick={() => setIsOpen(false)}
              aria-label="Close Buddy"
            >
              ✕
            </button>

          </header>

          {/* Chat Body */}

          <div className="buddy-chat-body">

            <div className="buddy-welcome">

              <div className="buddy-large-avatar">
                🤖
              </div>

              <h3>Hey there, Explorer! 👋</h3>

              <p>
                I'm Buddy! Your personal learning friend.
                Ask me questions and let's discover
                something amazing together!
              </p>

            </div>

            {/* Suggested Questions */}

            {messages.length === 0 && (
              <div className="buddy-suggestions">

                <strong>What would you like to learn?</strong>

                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    className="buddy-suggestion-button"
                    onClick={() =>
                      handleSuggestion(suggestion)
                    }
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

            </div>

          </div>

          {/* Message Input */}

          <div className="buddy-input-area">

            <input
              type="text"
              placeholder="Ask Buddy something..."
              value={message}
              onChange={(event) =>
                setMessage(event.target.value)
              }
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  handleSend();
                }
              }}
              aria-label="Message Buddy"
            />

            <button
              onClick={handleSend}
              disabled={!message.trim()}
              aria-label="Send message"
            >
              ➤
            </button>

          </div>

          <div className="buddy-footer">
            Buddy AI · Learning made fun! 💜
          </div>

        </section>
      )}

    </div>
  );
}

export default BuddyAssistant;
