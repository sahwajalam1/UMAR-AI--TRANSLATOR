// server/routes/translate.js
import express from "express";
import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

const router = express.Router();

router.post("/", async (req, res) => {
  const { text, target = "en", source = "auto" } = req.body;

  if (!text || text.trim() === "") {
    return res.status(400).json({ error: "Text is required" });
  }

  try {
    const response = await axios.post(
      `https://translation.googleapis.com/language/translate/v2?key=${process.env.GOOGLE_API_KEY}`,
      {
        q: text,
        target,
        source: source === "auto" ? "" : source
      }
    );

    const result = response.data.data.translations[0];

    res.json({
      translatedText: result.translatedText,
      detectedLanguage: result.detectedSourceLanguage || null,
      provider: "Google Translate"
    });
  } catch (error) {
    console.error("Translate Error:", error.response?.data || error.message);
    res.status(500).json({ error: "Translation failed" });
  }
});

export default router;