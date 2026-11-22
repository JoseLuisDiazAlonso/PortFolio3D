import {useTranslation} from 'react-i18next';

const LANGS = ["en", "es"];

export default function LanguageToggle() {
    const {i18n, t} = useTranslation();
    const current = i18n.language;

    return (
        <div
        role="group"
        aria-label={t("nav.language")}
        className="flex rounded-full border border-white/10 bg-ink-800 p-0.5 text-xs font-bold">
            {LANGS.map((lang) => {
                const active = current === lang;
               return (
                <button
                key={lang}
                type="button"
                onClick={() => i18n.changeLanguage(lang)}
                aria-pressed={active}
                className={`rounded-full px-3 py-1 uppercase transition-colors ${active ? "bg-linear-to-r from-neon-cyan to neon-violet text-ink-950" : "text-muted hover:text-white"}`}>
                    {lang}
                </button>
               )
            })}
        </div>
    )
}