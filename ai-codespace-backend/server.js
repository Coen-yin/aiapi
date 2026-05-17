import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { generateResponse } from "./hf.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ status: "AI server running 🚀" });
});

app.post("/api/chat", async (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ error: "No message provided" });
  }

  const result = await generateResponse(message);

  res.json({
    input: message,
    response: result
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`AI Server running on port ${PORT}`);
});
