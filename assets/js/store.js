/* Shared storage helpers. The demo keeps edits in this browser's localStorage. */
const MENU_KEY = "hosh_menu_v1";
const LANG_KEY = "hosh_lang";

const MenuStore = {
  load() {
    try {
      const raw = localStorage.getItem(MENU_KEY);
      if (raw) {
        const data = JSON.parse(raw);
        if (data && data.restaurant && Array.isArray(data.categories) && Array.isArray(data.items)) {
          return data;
        }
      }
    } catch (err) {
      console.warn("Could not read saved menu, using sample data", err);
    }
    return JSON.parse(JSON.stringify(SEED_MENU));
  },
  save(data) {
    localStorage.setItem(MENU_KEY, JSON.stringify(data));
  },
  reset() {
    localStorage.removeItem(MENU_KEY);
  },
  isEdited() {
    return !!localStorage.getItem(MENU_KEY);
  }
};

const Lang = {
  get() {
    return localStorage.getItem(LANG_KEY) === "en" ? "en" : "ar";
  },
  set(lang) {
    localStorage.setItem(LANG_KEY, lang === "en" ? "en" : "ar");
  }
};

function money(value, lang, data) {
  const currency = lang === "ar" ? data.restaurant.currency_ar : data.restaurant.currency_en;
  const n = Number(value) || 0;
  const text = n % 1 === 0 ? String(n) : n.toFixed(2);
  return { text, currency };
}

function text(obj, base, lang) {
  const ar = obj[base + "_ar"] || "";
  const en = obj[base + "_en"] || "";
  return lang === "ar" ? (ar || en) : (en || ar);
}

function escapeHtml(str) {
  return String(str == null ? "" : str).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

function uid(prefix) {
  return (prefix || "id") + "-" + Math.random().toString(36).slice(2, 8);
}
