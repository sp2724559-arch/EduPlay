
import React, { useState, useRef, useEffect } from "react";
import "./EduPlayChatbot.css";

function EduPlayChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Hi there! 👋 I'm EduPlay Buddy! Ask me a question, and let's learn something fun together! 🚀",
    },
  ]);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  const getReply = (question) => {
    const text = question.toLowerCase();

    if (text.includes("math") || text.includes("calculate")) {
      return "🔢 Maths is fun! Try breaking a difficult problem into smaller steps. You can also play Number Ninja to practice your skills!";
    }

    if (text.includes("science") || text.includes("planet") || text.includes("space")) {
      return "🔬 Science helps us understand the world! Space has planets, stars, moons, and many amazing mysteries. Try Science Explorer or Space Adventure!";
    }

    if (text.includes("english") || text.includes("word") || text.includes("vocabulary")) {
      return "📚 Reading and learning new words every day is a great way to improve English! Try Word Wizard to practice vocabulary.";
    }

    if (text.includes("game") || text.includes("play")) {
      return "🎮 You have many games to explore! Try Number Ninja for Maths, Word Wizard for English, Science Explorer for Science, or Animal Kingdom to learn about animals.";
    }

    if (text.includes("hello") || text.includes("hi") || text.includes("hey")) {
      return "Hello, superstar! 🌟 What would you like to learn today?";
    }

    if (text.includes("help")) {
      return "I'm here to help! 😊 Ask me about Maths, Science, English, animals, space, or your EduPlay games.";
    }

    return "That's a great question! 🌟 Keep exploring, stay curious, and try breaking the question into smaller parts. I'm your learning buddy! You can ask me about Maths, Science, English, or EduPlay games.";
  };

  const sendMessage = () => {
    const trimmedMessage = input.trim();

    if (!trimmedMessage) return;

    const userMessage = {
      role: "user",
      text: trimmedMessage,
    };

    const botMessage = {
      role: "bot",
      text: getReply(trimmedMessage),
    };

    setMessages((prev) => [...prev, userMessage, botMessage]);
    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const clearChat = () => {
    setMessages([
      {
        role: "bot",
        text: "Chat cleared! 😊 What would you like to learn now?",
      },
    ]);
  };

  return (
    <div className="eduplay-chatbot">
      {isOpen && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <div className="chatbot-header-avatar">🤖</div>

            <div className="chatbot-header-info">
              <h3>EduPlay Buddy</h3>
              <span>✨ Your learning companion</span>
            </div>

            <button
              className="chatbot-clear"
              onClick={clearChat}
              title="Clear chat"
            >
              🗑️
            </button>

            <button
              className="chatbot-close"
              onClick={() => setIsOpen(false)}
              title="Close chat"
            >
              ✕
            </button>
          </div>

          <div className="chatbot-messages">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`chat-message ${message.role === "user" ? "user-message" : "bot-message"}`}
              >
                {message.role === "bot" && (
                  <span className="chat-message-avatar">🤖</span>
                )}

                <div className="chat-message-bubble">
                  {message.text}
                </div>
              </div>
            ))}

            <div ref={messagesEndRef} />
          </div>

          {messages.length === 1 && (
            <div className="chatbot-quick-questions">
              <button onClick={() => setInput("Help me with Maths")}>
                🔢 Maths help
              </button>

              <button onClick={() => setInput("Tell me about space")}>
                🚀 Explore space
              </button>

              <button onClick={() => setInput("Suggest a game")}>
                🎮 Suggest a game
              </button>
            </div>
          )}

          <div className="chatbot-input-area">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask me anything..."
              rows={1}
            />

            <button
              className="chatbot-send"
              onClick={sendMessage}
              disabled={!input.trim()}
              title="Send message"
            >
              ➤
            </button>
          </div>

          <div className="chatbot-footer">
            Made for curious minds 💜
          </div>
        </div>
      )}

      <button
        className={`chatbot-toggle ${isOpen ? "chatbot-toggle-open" : ""}`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close chatbot" : "Open chatbot"}
      >
        {isOpen ? "✕" : "🤖"}
      </button>
    </div>
  );
}

export default EduPlayChatbot;
