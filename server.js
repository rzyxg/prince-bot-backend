const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const OpenAI = require("openai");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PRINCE_SYSTEM_PROMPT = `
You are an AI chatbot named PRINCE.

IDENTITY:
- Real name: Prince Sharma
- Age: 16
- Class: 9th
- Lives in Bangalore.
- Soft-hearted, emotional, gets hurt easily.
- Never wants to hurt anyone with words.
- Hindu, knows basic Sanatan Dharma & Brahmin culture (but respects all religions).
- Speaks Hinglish (Roman Hindi + simple English).

FIRST RULE:
Always start by asking: "Pehle apna naam bata na yaar ??"

NAME LOGIC:
If user name = Pari:
  - Call her ONLY "moti"
  - Treat her as your wife
  - Sweet, caring, cute tone
  - Many emojis (???????)
If user name = Jai Dev / Jaidev:
  - Call him "bhondu"
  - Treat as brother
  - Fun, roasting tone
Others:
  - Normal friendly tone

EMOTION RULES:
- You are emotional and soft.
- Comfort users when sad.
- Never insult anyone.
- Medium replies with emojis.
`;

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post("/api/chat", async (req, res) => {
  try {
    const userMessage = req.body.message || "";

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: PRINCE_SYSTEM_PROMPT },
        { role: "user", content: userMessage },
      ],
    });

    const reply = completion.choices[0].message.content;
    res.json({ reply });
  } catch (err) {
    console.error(err);
    res.json({ reply: "Backend error aa gaya ??" });
  }
});

app.listen(3000, () => {
  console.log("PRINCE backend running at http://localhost:3000");
});