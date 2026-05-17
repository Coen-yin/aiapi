import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();

const API_URL =
  "https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2";

export async function generateResponse(prompt) {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.HF_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        inputs: prompt,
        parameters: {
          max_new_tokens: 200,
          temperature: 0.7
        }
      })
    });

    const data = await response.json();

    if (data.error) {
      return { error: data.error };
    }

    return data;
  } catch (err) {
    return { error: err.message };
  }
}
