
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const Groq = require("groq-sdk");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

app.get("/", (req, res) => {
  res.send("Cosmo AI Backend is running!");
});

app.post("/chat", async (req, res) => {
  try {
    const message = req.body.message;

    console.log("User said:", message);

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "user",
          content: message
        }
      ],
      model: "openai/gpt-oss-120b"
    });

    const aiReply = completion.choices[0].message.content;

    res.json({
      reply: aiReply
    });

  } catch (error) {
    console.error("Groq Error:", error.message);

    res.status(500).json({
      reply: "Sorry! Cosmo AI is unable to respond right now."
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
