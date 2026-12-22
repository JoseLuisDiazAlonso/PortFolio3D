import { useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

export function useMouseMotion() {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    useEffect(() => {
        const handleMove = (e) => {
            x.set((e.clientX / window.innerWidth) * 2 - 1);
            y.set((e.clientY / window.innerHeight) * 2 - 1)
        }
        window.addEventListener('pointermove', handleMove);
        return () => window.removeEventListener('pointermove', handleMove);
    }, [x, y]);

    //suavizando: el equivalente al damp del cubo
    const smoothX = useSpring(x, {stiffness: 60, damping: 20});
    const smootY = useSpring(y, {stiffness: 60, damping: 20});
    return {x: smoothX, y: smootY};
}