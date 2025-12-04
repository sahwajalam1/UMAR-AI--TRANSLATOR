// ================================================================
// api.js – Ultra Luxe Premium API Layer (2025 Final)
// Google Translate + OCR + Voice + Live + Base64 + Notifications
// ================================================================

const BACKEND_URL = "http://localhost:5000"; // Change if deployed

// ======================== 1. Google Translate (Text → Text) ========================
export async function translateText(text, target = "en", source = "auto") {
  if (!text?.trim()) return { error: true, message: "Text is empty" };

  try {
    const res = await fetch(`${BACKEND_URL}/api/translate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, source, target })
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();

    return {
      success: true,
      translatedText: data.translatedText || data.text,
      detectedLanguage: data.detectedLanguage || data.detected_source_language,
      provider: "Google Translate"
    };
  } catch (err) {
    return apiError("Translation failed", err);
  }
}

// ======================== 2. Google OCR (Image → Text) ========================
export async function extractTextFromImage(fileOrBase64) {
  let base64 = typeof fileOrBase64 === "string" 
    ? fileOrBase64 
    : await fileToBase64(fileOrBase64);

  if (!base64) return { error: true, message: "Invalid image" };

  try {
    const res = await fetch(`${BACKEND_URL}/api/ocr`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ imageBase64: `data:image/jpeg;base64,${base64}` })
    });

    if (!res.ok) throw new Error(`OCR HTTP ${res.status}`);
    const data = await res.json();

    return {
      success: true,
      extractedText: data.extractedText || data.text || "No text found",
      provider: "Google Cloud Vision"
    };
  } catch (err) {
    return apiError("OCR failed", err);
  }
}

// ======================== 3. Voice Recognition (Mic → Text) ========================
export function startVoiceRecognition({
  lang = "en-US",
  onResult,
  onError = () => {},
  onStart = () => {},
  onEnd = () => {}
}) {
  if (!('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)) {
    notify("Mic not supported in this browser", "error");
    return null;
  }

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new SpeechRecognition();

  recognition.lang = lang;
  recognition.interimResults = false;
  recognition.continuous = false;

  recognition.onstart = () => {
    notify("Listening...", "success");
    onStart();
  };

  recognition.onresult = (e) => {
    const transcript = e.results[0][0].transcript;
    const confidence = e.results[0][0].confidence;
    onResult(transcript, confidence);
  };

  recognition.onerror = (e) => {
    notify("Voice error: " + e.error, "error");
    onError(e);
  };

  recognition.onend = () => {
    onEnd();
  };

  recognition.start();
  return recognition;
}

// ======================== 4. File → Base64 Converter ========================
export function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    if (!file) return reject("No file");
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// ======================== 5. Live Typing Translation (Debounced) ========================
let liveTimeout = null;
export function liveTranslate(text, target, callback, delay = 600) {
  clearTimeout(liveTimeout);
  if (!text.trim()) {
    callback("");
    return;
  }

  liveTimeout = setTimeout(async () => {
    const result = await translateText(text, target);
    callback(result.success ? result.translatedText : "...");
  }, delay);
}

// ======================== 6. Common Error Handler ========================
export function apiError(message, error) {
  console.error("API Error:", message, error);
  notify(message + " – Check internet/server", "error");
  return {
    success: false,
    error: true,
    message,
    details: error?.message || String(error)
  };
}

// ======================== 7. Premium Notification System ========================
export function notify(message, type = "info", duration = 4000) {
  // If you have Utils.showToast → use it
  if (window.Utils?.showToast) {
    Utils.showToast(message, type);
    return;
  }

  // Fallback premium toast
  const toast = document.createElement("div");
  toast.className = `fixed bottom-6 right-6 z-50 px-8 py-5 rounded-2xl shadow-2xl text-white font-bold text-lg backdrop-blur-xl border border-white/20 animate-slide-up`;
  
  const colors = {
    success: "bg-emerald-600",
    error: "bg-rose-600",
    warning: "bg-amber-600",
    info: "bg-gradient-to-r from-amber-500 to-yellow-600"
  };
  
  toast.className += ` ${colors[type] || colors.info}`;
  toast.textContent = message;

  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), duration);
}

// Auto init notification style
document.head.insertAdjacentHTML("beforeend", `<style>
  @keyframes slide-up { from { transform: translateY(100px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
  .animate-slide-up { animation: slide-up 0.5s ease-out; }
</style>`);

// ======================== EXPORT ALL AS PREMIUM API ========================
const UltraAPI = {
  translateText,
  extractTextFromImage,
  startVoiceRecognition,
  fileToBase64,
  liveTranslate,
  notify,
  apiError
};

// Make it globally accessible (optional)
window.UltraAPI = UltraAPI;

export default UltraAPI;