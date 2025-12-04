import { translateText } from './api.js';

const translateBtn = document.getElementById('translate-btn');
const inputText = document.getElementById('input-text');
const outputDiv = document.getElementById('output');
const targetLang = document.getElementById('target-lang'); // Hindi select

// Female Voice Function
function speakInFemaleVoice(text) {
  const utterance = new SpeechSynthesisUtterance(text);
  const voices = speechSynthesis.getVoices();
  
  // Best female voices priority
  const femaleVoice = voices.find(v => 
    v.name.toLowerCase().includes("female") ||
    v.name.includes("Zira") ||
    v.name.includes("Google हिन्दी") ||
    v.name.includes("Microsoft") && v.name.includes("Female")
  ) || voices.find(v => v.lang.startsWith("hi")) || voices[0];

  utterance.voice = femaleVoice;
  utterance.lang = "hi-IN";
  utterance.rate = 0.9;
  utterance.pitch = 1.3;
  speechSynthesis.speak(utterance);
}

// MAIN TRANSLATE FUNCTION
translateBtn.addEventListener('click', async () => {
  const text = inputText.value.trim();
  if (!text) {
    outputDiv.innerHTML = `<p class="text-red-500">Kuch toh likho bhai!</p>`;
    return;
  }

  // Loading animation
  outputDiv.innerHTML = `
    <div class="text-center">
      <p class="text-yellow-500 text-2xl animate-pulse">Enchanting your words...</p>
    </div>
  `;

  // Real LibreTranslate API call
  const translated = await translateText(text, targetLang.value || "hi");

  // Show beautiful result
  outputDiv.innerHTML = `
    <div class="bg-gradient-to-r from-amber-600 to-yellow-600 p-8 rounded-3xl shadow-2xl text-white">
      <p class="text-3xl font-bold mb-4">${translated}</p>
      <div class="flex gap-4 justify-center">
        <button onclick="navigator.clipboard.writeText('${translated}').then(()=>alert('Copied!'))" 
                class="px-6 py-3 bg-white/20 hover:bg-white/30 rounded-xl font-bold">
          Copy
        </button>
        <button onclick="speakInFemaleVoice('${translated}')" 
                class="px-8 py-3 bg-pink-600 hover:bg-pink-700 rounded-xl font-bold flex items-center gap-2">
          Female Voice
        </button>
      </div>
    </div>
  `;

  // Auto speak in female voice
  speakInFemaleVoice(translated);
});