// server/routes/ocr.js
import express from "express";
import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

const router = express.Router();

router.post("/", async (req, res) => {
  const { imageBase64 } = req.body;

  if (!imageBase64) {
    return res.status(400).json({ error: "Image required" });
  }

  try {
    const response = await axios.post(
      `https://vision.googleapis.com/v1/images:annotate?key=${process.env.GOOGLE_API_KEY}`,
      {
        requests: [
          {
            image: { content: imageBase64.replace(/^data:image\/[a-z]+;base64,/, "") },
            features: [{ type: "TEXT_DETECTION" }]
          }
        ]
      }
    );

    const text = response.data.responses[0]?.fullTextAnnotation?.text || "";

    res.json({
      extractedText: text.trim() || "No text detected",
      provider: "Google Cloud Vision"
    });
  } catch (error) {
    console.error("OCR Error:", error.response?.data || error.message);
    res.status(500).json({ error: "OCR failed" });
  }
});

export default router;