
const express = require("express");
const cors = require("cors");
const path = require("path");

require("dotenv").config({
  path: path.join(__dirname, ".env"),
});

const OpenAI = require("openai");

const app = express();
const PORT = process.env.PORT || 5000;

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Middleware
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5177",
      "https://eduplay-8b494.web.app",
      "https://eduplay-8b494.firebaseapp.com",
    ],
  })
);
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("EduPlay Buddy AI Server is running! 🤖");
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Buddy AI backend is ready!",
  });
});

// AI Chat endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;

    // Validate message
    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        success: false,
        error: "Please provide a valid message.",
      });
    }

    if (message.length > 2000) {
      return res.status(400).json({
        success: false,
        error: "Message is too long. Maximum 2000 characters.",
      });
    }

    // Send message to AI
    const response = await openai.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-5.4-mini",
      instructions: `
        You are Buddy, a friendly educational AI assistant inside EduPlay,
        an educational gaming application for children.

        Your responsibilities:
        - Help children learn Maths, Science, English and General Knowledge.
        - Explain difficult concepts using simple words and examples.
        - Be friendly, encouraging, patient and positive.
        - Encourage curiosity and critical thinking.
        - Provide quizzes, riddles and educational stories when requested.
        - Keep answers appropriate for children.
        - Use emojis occasionally to make learning fun.
        - Keep answers clear and reasonably short.
        - Never shame a child for incorrect answers.
        - If a question is unrelated to learning, respond politely.
      `,
      input: message,
      max_output_tokens: 500,
    });

    res.json({
      success: true,
      reply: response.output_text,
    });
  } catch (error) {
  console.error("========== BUDDY AI ERROR ==========");
  console.error(error);
  console.error("Error message:", error.message);
  console.error("Error status:", error.status);
  console.error("Error code:", error.code);
  console.error("====================================");

  res.status(500).json({
    success: false,
    error: error.message || "Unknown AI error",
    code: error.code || null,
    status: error.status || null,
  });
}
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
  console.log(`🤖 Buddy AI Server running on port ${PORT}`);
});
