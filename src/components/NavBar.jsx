import { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
// Rutas según TU estructura (NavBar.jsx está en src/components/).
// Los hooks y SECTIONS deben usar export CON NOMBRE (sin default).
import { SECTIONS } from "../sections/Sections";
import { useScrollSpy } from "../components/Usescrollspy";
import { useScrolled } from "../components/UsesSrolled";
import LanguageToggle from "../components/Languagetoggle";
import MobileMenu from "../components/Mobilemenu";

export default function NavBar() {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const activeId = useScrollSpy(SECTIONS);
  const scrolled = useScrolled();

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = useCallback(() => setIsOpen(false), []);

  return (
    <>
      {/* Mockup: barra oscura con borde inferior sutil desde el principio.
          Al hacer scroll pasa a "glass": más transparente + blur + sombra. */}
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b border-white/5 transition-all duration-300 ${
          scrolled || isOpen
            ? "bg-ink-950/70 shadow-lg shadow-black/30 backdrop-blur-lg"
            : "bg-ink-950/90"
        }`}
      >
        {/* Mockup: ancho completo (sin max-w), con ~48px de margen lateral en desktop */}
        <nav
          aria-label={t("nav.main")}
          className="flex h-nav items-center justify-between gap-4 px-4 sm:px-6 lg:px-12"
        >
          {/* Marca: insignia "JL" con degradado cian → violeta, como en el mockup */}
          <a href="#about" className="flex min-w-0 items-center gap-3">
            <span
              aria-hidden="true"
              className="grid size-10 shrink-0 place-items-center rounded-lg bg-linear-to-br from-neon-cyan to-neon-violet text-sm font-extrabold text-ink-950 shadow-neon"
            >
              JLD
            </span>
            {/* En móvil el nombre ocupa 2 líneas (mockup pág. 10) */}
            <span className="max-w-[8.5rem] text-[15px] font-bold leading-tight text-white sm:max-w-none sm:text-base">
              José Luis Díaz Alonso
            </span>
          </a>

          {/* Enlaces desktop */}
          <ul className="hidden items-center gap-9 md:flex">
            {SECTIONS.map((id) => {
              const active = activeId === id;
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={active ? "true" : undefined}
                    className={`relative py-2 text-sm font-semibold transition-colors ${
                      active ? "text-white" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {t(`nav.${id}`)}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-linear-to-r from-neon-cyan to-neon-violet transition-opacity duration-300 ${
                        active ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex shrink-0 items-center gap-3">
            <LanguageToggle />

            {/* Hamburguesa: caja redondeada con borde, icono SVG
                (el carácter ☰ se ve distinto según la fuente de cada sistema) */}
            <button
              type="button"
              onClick={toggleMenu}
              aria-label={isOpen ? t("nav.closeMenu") : t("nav.openMenu")}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              className="grid size-9 place-items-center rounded-lg border border-white/10 bg-ink-800 text-slate-200 transition-colors hover:text-white md:hidden"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="size-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                {isOpen ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </nav>
      </header>

      <MobileMenu isOpen={isOpen} onClose={closeMenu} activeId={activeId} />
    </>
  );
}