// ================================================================
// utils.js – Ultra Luxe Premium Utilities (2025 Final Edition)
// Toast, Debounce, Copy, Loader, History, Base64, JSON Safe
// ================================================================

const Utils = (() => {
  // ======================== 1. Premium Toast Notification ========================
  const showToast = (message, type = "info", duration = 4000) => {
    // Remove old toasts
    document.querySelectorAll('.ultra-toast').forEach(t => t.remove());

    const toast = document.createElement("div");
    toast.className = `ultra-toast fixed bottom-8 right-8 z-[9999] px-8 py-5 rounded-2xl shadow-2xl backdrop-blur-xl border text-white font-bold text-lg flex items-center gap-4 transform translate-y-24 opacity-0 transition-all duration-700`;

    const icons = {
      success: `<svg class="w-7 h-7" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"/></svg>`,
      error: `<svg class="w-7 h-7" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"/></svg>`,
      warning: `<svg class="w-7 h-7" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.742-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"/></svg>`,
      info: `<svg class="w-7 h-7" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"/></svg>`
    };

    const colors = {
      success: "bg-emerald-600/90 border-emerald-400",
      error: "bg-rose-600/90 border-rose-400",
      warning: "bg-amber-600/90 border-amber-400",
      info: "bg-gradient-to-r from-amber-500 to-yellow-600 border-yellow-400"
    };

    toast.innerHTML = `${icons[type] || icons.info}<span>${message}</span>`;
    toast.className += ` ${colors[type] || colors.info}`;

    document.body.appendChild(toast);

    // Animate in
    requestAnimationFrame(() => {
      toast.classList.replace("translate-y-24", "translate-y-0");
      toast.classList.replace("opacity-0", "opacity-100");
    });

    // Auto remove
    setTimeout(() => {
      toast.classList.replace("opacity-100", "opacity-0");
      toast.classList.replace("translate-y-0", "translate-y-24");
      toast.addEventListener("transitionend", () => toast.remove(), { once: true });
    }, duration);
  };

  // ======================== 2. Smart Debounce ========================
  const debounce = (func, delay = 300) => {
    let timeout;
    return (...args) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => func.apply(this, args), delay);
    };
  };

  // ======================== 3. Premium Copy to Clipboard ========================
  const copyText = async (text, successMsg = "Copied!", errorMsg = "Copy failed!") => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg, "success");
      return true;
    } catch (err) {
      // Fallback for old browsers
      const textarea = document.createElement("textarea");
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      showToast(successMsg + " (fallback)", "success");
      return true;
    }
  };

  // ======================== 4. Golden Loader ========================
  const showLoader = (parent = document.body) => {
    const loader = document.createElement("div");
    loader.id = "ultra-loader";
    loader.className = "fixed inset-0 bg-black/70 backdrop-blur-md z-[99999] flex items-center justify-center";
    loader.innerHTML = `
      <div class="relative">
        <div class="w-24 h-24 border-8 border-amber-600/30 rounded-full animate-spin"></div>
        <div class="absolute inset-0 w-24 h-24 border-t-8 border-amber-500 rounded-full animate-spin"></div>
        <div class="absolute inset-4 w-16 h-16 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-full animate-ping"></div>
        <div class="absolute inset-0 flex items-center justify-center text-amber-400 font-bold text-2xl">Umar</div>
      </div>
    `;
    parent.appendChild(loader);
  };

  const hideLoader = () => {
    const loader = document.getElementById("ultra-loader");
    if (loader) {
      loader.classList.add("opacity-0");
      setTimeout(() => loader.remove(), 500);
    }
  };

  // ======================== 5. File → Base64 (Premium) ========================
  const fileToBase64 = (file) => new Promise((resolve, reject) => {
    if (!file) return reject("No file");
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject("File read failed");
    reader.readAsDataURL(file);
  });

  // ======================== 6. Premium Local Storage ========================
  const storage = {
    save(key, data) {
      try {
        localStorage.setItem(`umar_${key}`, JSON.stringify(data));
        showToast("Saved", "success");
      } catch (e) {
        showToast("Storage full", "error");
      }
    },
    load(key, fallback = []) {
      try {
        const item = localStorage.getItem(`umar_${key}`);
        return item ? JSON.parse(item) : fallback;
      } catch {
        return fallback;
      }
    },
    clear(key) {
      localStorage.removeItem(`umar_${key}`);
      showToast("Cleared", "success");
    },
    clearAll() {
      Object.keys(localStorage)
        .filter(k => k.startsWith("umar_"))
        .forEach(k => localStorage.removeItem(k));
      showToast("All cleared", "success");
    }
  };

  // ======================== 7. Safe JSON Parse ========================
  const safeJSON = (str, fallback = null) => {
    try {
      return JSON.parse(str);
    } catch {
      return fallback;
    }
  };

  // ======================== Export All ========================
  return {
    showToast,
    debounce,
    copyText,
    showLoader,
    hideLoader,
    fileToBase64,
    storage,
    safeJSON
  };
})();

// Global access
window.Utils = Utils;

// Auto inject toast animation CSS
document.head.insertAdjacentHTML("beforeend", `
  <style>
    .ultra-toast { transition: all 0.7s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
    .ultra-toast.opacity-100 { transform: translateY(0) !important; opacity: 1 !important; }
  </style>
`);

console.log("%c Utils Ultra Luxe Loaded", "color: gold; font-size: 16px; font-weight: bold");