/**Vamos a generar un botón flotante que me permita volver al pricipio al ser pulsado.  */

import { useState, useEffect } from "react";
import {AnimatePresence, motion} from "framer-motion";

const SCROLL_THRESHOLD = 300; // Umbral de desplazamiento para mostrar el botón

const ScrollTopButton = ({label = "Volver arriba"}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > SCROLL_THRESHOLD) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
        {isVisible && (
            <motion.button
            type="button"
            onClick={handleScrollToTop}
            aria-label={label}
            initial={{ opacity: 0, y: 16, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.8 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-cyan-400 bg-black/70 text-cyan-400 shadow-cyan-500/40 backdrop-blur transition-colors hover:border-violet-400 hover: text-viole-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-blcak"
>
    <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    className="h-5 w-5"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round">
        <path d="M12 19V5M5 12l7-7 7 7"/>
    </svg>
</motion.button>  
)}
</AnimatePresence>
 );
};
export default ScrollTopButton;
