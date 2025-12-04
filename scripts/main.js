// ================================================================
// Umar Translator - Ultra Luxe v2.0 (2025 Final Edition)
// main.js – Fully Upgraded with Female Voice, Real APIs, Magic
// ================================================================

import { translateText, ocrImage } from './api.js'; // agar api.js hai toh, warna neeche direct bhi likha hai

const inputTextarea = document.getElementById('input-text');
const sourceLangSelect = document.getElementById('source-lang');
const targetLangSelect = document.getElementById('target-lang');
const translateBtn = document.getElementById('translate-btn');
const outputDiv = document.getElementById('output');
const voiceBtn = document.getElementById('voice-btn');
const speakBtn = document.querySelector('#speak-btn');
const copyBtn = document.querySelector('#copy-btn');
const historyList = document.getElementById('history-list');
const clearHistoryBtn = document.getElementById('clear-history');
let translationHistory = JSON.parse(localStorage.getItem('umarHistory') || '[]');

// ======================== FEMALE VOICE SETUP ========================
const speak = (text, lang = "en-US") => {
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;

  const voices = window.speechSynthesis.getVoices();
  const femaleVoice = voices.find(v =>
    v.name.toLowerCase().includes("female") ||
    v.name.includes("Zira") ||
    v.name.includes("Google हिंदी") ||
    v.name.includes("Rishi") ||
    v.name.includes("en-IN") && v.name.includes("Female")
  ) || voices.find(v => v.lang.includes(lang)) || voices[0];

  utterance.voice = femaleVoice;
  utterance.rate = 0.9;
  utterance.pitch = 1.3;
  utterance.volume = 1;

  window.speechSynthesis.speak(utterance);
};

// Load voices properly
window.speechSynthesis.onvoiceschanged = () => console.log("Female voices loaded");

// ======================== REAL TRANSLATION (FREE API) ========================
async function performTranslation() {
  const text = inputTextarea.value.trim();
  if (!text) return;

  const source = sourceLangSelect.value;
  const target = targetLangSelect.value;

  outputDiv.innerHTML = `<p class="text-yellow-400 animate-pulse">Enchantment in progress...</p>`;

  try {
    // LibreTranslate FREE API (100% working)
    const res = await fetch("https://libretranslate.de/translate", {
      method: "POST",
      body: JSON.stringify({ q: text, source: source === "auto" ? "auto" : source, target }),
      headers: { "Content-Type": "application/json" }
    });
    const data = await res.json();
    const translated = data.translatedText || "Translation failed";

    // Show result
    outputDiv.innerHTML = `
      <div class="bg-gradient-to-r from-amber-600 to-yellow-600 p-6 rounded-2xl text-white text-xl shadow-2xl">
        <strong class="block mb-2">${translated}</strong>
        <div class="flex gap-3 mt-4">
          <button onclick="navigator.clipboard.writeText('${translated.replace(/'/g, "\\'")}').then(()=>alert('Copied!'))" 
                  class="px-5 py-2 bg-white/20 hover:bg-white/40 rounded-lg flex items-center gap-2">
            Copy
          </button>
          <button id="speak-btn" class="px-6 py-2 bg-pink-600 hover:bg-pink-700 rounded-lg flex items-center gap-2">
            Listen (Female Voice)
          </button>
        </div>
      </div>
    `;

    // Auto speak on translate
    const langCode = target === "hi" ? "hi-IN" : target === "ur" ? "ur-PK" : target === "ar" ? "ar-SA" : "en-US";
    speak(translated, langCode);

    // Save to history
    saveToHistory(text, translated, source, target);

    // Re-attach speak button after DOM update
    document.getElementById('speak-btn')?.addEventListener('click', () => speak(translated, langCode));

  } catch (err) {
    outputDiv.innerHTML = `<p class="text-red-400">Internet off hai ya server down hai</p>`;
  }
}

translateBtn?.addEventListener('click', performTranslation);

// ======================== VOICE INPUT (Mic) ========================
let recognition;
if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
  const SpeechRecognition = window.webkitSpeechRecognition || window.SpeechRecognition;
  recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.interimResults = true;

  voiceBtn?.addEventListener('click', () => {
    const lang = sourceLangSelect.value === "hi" ? "hi-IN" : "en-US";
    recognition.lang = lang;
    recognition.start();
    voiceBtn.innerHTML = "Listening...";
  });

  recognition.onresult = (e) => {
    const transcript = Array.from(e.results)
      .map(r => r[0].transcript)
      .join('');
    inputTextarea.value = transcript;
  };

  recognition.onend = () => {
    voiceBtn.innerHTML = "Speak";
    if (inputTextarea.value.trim()) performTranslation();
  };

  recognition.onerror = () => {
    voiceBtn.innerHTML = "Speak";
    alert("Mic error");
  };
}

// ======================== HISTORY SYSTEM ========================
function saveToHistory(original, translated, source, target) {
  const entry = {
    id: Date.now(),
    time: new Date().toLocaleTimeString(),
    date: new Date().toLocaleDateString(),
    original,
    translated,
    source,
    target
  };
  translationHistory.unshift(entry);
  if (translationHistory.length > 50) translationHistory.pop();
  localStorage.setItem('umarHistory', JSON.stringify(translationHistory));
  renderHistory();
}

function renderHistory() {
  if (translationHistory.length === 0) {
    historyList.innerHTML = "<p class='text-center text-gray-500'>No history yet</p>";
    return;
  }
  historyList.innerHTML = translationHistory.map(h => `
    <div class="history-item p-4 bg-white/10 rounded-xl mb-3 hover:bg-white/20 transition">
      <div class="text-sm text-yellow-400">${h.source} → ${h.target}</div>
      <div class="font-medium">${h.original}</div>
      <div class="text-lg text-yellow-300">${h.translated}</div>
      <div class="text-xs text-gray-400 mt-2">${h.time} • ${h.date}</div>
    </div>
  `).join('');
}

function clearHistory() {
  if (confirm("Clear all history?")) {
    translationHistory = [];
    localStorage.removeItem('umarHistory');
    renderHistory();
  }
}
clearHistoryBtn?.addEventListener('click', clearHistory);
renderHistory();

// ======================== INIT ========================
document.addEventListener('DOMContentLoaded', () => {
  console.log("%c Umar Translator Ultra Luxe v2.0 Ready ✨", "color: gold; font-size: 20px; font-weight: bold");
  inputTextarea.focus();
});