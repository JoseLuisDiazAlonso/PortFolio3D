import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import es from "./locales/es.json";
import en from "./locales/en.json";

// Recupera el idioma guardado (try/catch: localStorage puede fallar en modo privado)
let saved = null;
try {
  saved = localStorage.getItem("lang");
} catch {
  // localStorage no está disponible, se usa el idioma por defecto
}

i18n.use(initReactI18next).init({
  resources: {
    es: { translation: es },
    en: { translation: en },
  },
  lng: saved ?? "es",
  fallbackLng: "es",
  supportedLngs: ["es", "en"],
  interpolation: { escapeValue: false }, // React ya escapa por defecto
});

// Cada cambio de idioma: actualiza <html lang> (accesibilidad + SEO) y lo guarda
const syncLang = (lng) => {
  document.documentElement.lang = lng;
  try {
    localStorage.setItem("lang", lng);
  } catch {
    // localStorage no está disponible; no se puede persistir el cambio
  }
};
syncLang(i18n.language);
i18n.on("languageChanged", syncLang);

export default i18n;