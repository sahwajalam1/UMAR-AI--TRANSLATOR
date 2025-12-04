// api.js → 100% FREE LIBRETRANSLATE (No key, No server needed)

export async function translateText(text, targetLang = "hi") {
  if (!text?.trim()) return "Kuch likho bhai!";

  try {
    const res = await fetch("https://libretranslate.de/translate", {
      method: "POST",
      body: JSON.stringify({
        q: text,
        source: "auto",
        target: targetLang,
        format: "text"
      }),
      headers: { "Content-Type": "application/json" }
    });

    const data = await res.json();
    return data.translatedText || "Translation failed ho gaya";
  } catch (error) {
    return "Internet off hai ya LibreTranslate down hai";
  }
}