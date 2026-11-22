import { useEffect } from "react";
import {AnimatePresence, motion} from "framer-motion";
import { useTranslation } from "react-i18next";
import {SECTIONS} from "../sections/Sections.js";
import LanguageToggle from "./LanguageToggle";

//Overlay a pantalla completa
export default function MobileMenu ({isOpen, onClose, activeId}) {
    const {t} = useTranslation();

    useEffect (() => {
        if (!isOpen) return;

        //Boquea el scroll del fondo mientras el overlay esta abierto
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        //Cerrar con Escape
        const onKey = (e) => e.key === "Escape" && onClose();
        window.addEventListener("keydown", onKey);

        //Si se gira el móvil o se agranda la ventana a desktop, cerramos
        const mq = window.matchMedia("(min-width: 768px");
        const onMq = (e) => e.matches && onClose();
        window.addEventListener("change", onMq);

        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener("keydown", onKey);
            mq.removeEventListener("change", onMq);
        };
    },[isOpen, onClose]);

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div 
                id="mobile-menu"
                initial={{opacity: 0}}
                animate={{opacity: 1}}
                exit={{opacity: 0}}
                transition={{duration:0.25}}
                className="fixed inset-0 z-40 bg-ink-950/95 backdrop-blur-lg md:hidden">
                    <motion.ul 
                    initial={{y: 16}}
                    animate={{y: 0}}
                    exit={{y: 16}}
                    className="flex flex-col px-6 pt-[calc(var(--spacing-nav)+2rem]">
                        {SECTIONS.map((id) => (
                            <li key={id} className="border-b border-white/10">
                                <a href={`#${id}`}
                                onClick={onclose}
                                aria-current={activeId === id ? "true" : undefined}
                                className={`block py-4 text-2xl font-semibold transition-colors ${activeId === id ? "text-neon-cyan" : "text-white hover: text-neon-cyan"}`}>
                                    {t(`nav.${id}`)}
                                </a>
                            </li>
                        ))}
                    </motion.ul>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
