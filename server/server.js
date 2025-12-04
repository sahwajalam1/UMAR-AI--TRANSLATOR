// server.js → 100% FREE API Backend (LibreTranslate + OCR.space + Web Speech)

import express from "express";
import cors from "cors";
import axios from "axios";
import FormData from "form-data";

const app = express();
app.use(cors());
app.use(express.json({ limit: "20mb" }));
app.use(express.static("public")); // public folder serve karega (index.html)

const PORT = 5000;

// 1. FREE Translation → LibreTranslate (Unlimited)
app.post("/api/translate", async (req, res) => {
  const { text, source = "auto", target = "en" } = req.body;

  if (!text || text.trim() === "") {
    return res.status(400).json({ error: "Text bhejo bhai!" });
  }

  try {
    const response = await axios.post("https://libretranslate.de/translate", {
      q: text,
      source,
      target,
      format: "text"
    });

    res.json({
      translatedText: response.data.translatedText,
      detectedLanguage: response.data.detectedLanguage?.language || "auto",
      provider: "LibreTranslate (FREE)"
    });
  } catch (error) {
    res.status(500).json({ error: "Translation fail ho gaya" });
  }
});

// 2. FREE OCR → OCR.space (25,000 images/month free)
app.post("/api/ocr", async (req, res) => {
  const { imageBase64 } = req.body;
  if (!imageBase64) return res.status(400).json({ error: "Image bhejo" });

  try {
    const form = new FormData();
    form.append("base64Image", imageBase64.split(",")[1]);
    form.append("language", "eng"); // ara, hin, urd bhi support karta hai

    const ocrRes = await axios.post("https://api.ocr.space/parse/image", form, {
      headers: form.getHeaders()
    });

    const text = ocrRes.data.ParsedResults?.[0]?.ParsedText || "Koi text nahi mila";
    res.json({ extractedText: text.trim() });
  } catch (error) {
    res.status(500).json({ error: "OCR fail ho gaya" });
  }
});

// Health Check
app.get("/", (req, res) => {
  res.send(`
    <h1 style="text-align:center; margin-top:100px; color:#D4AF37; font-family:Arial">
      Umar Translator Ultra Luxe v2.0<br>
      <small>100% FREE Backend LIVE</small>
    </h1>
  `);
});

app.listen(PORT, () => {
  console.log(`Server chal raha hai: http://localhost:${PORT}`);
  console.log(`Translation + OCR + Voice → Sab FREE`);
});