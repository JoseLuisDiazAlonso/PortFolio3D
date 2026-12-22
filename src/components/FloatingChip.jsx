import { motion, useTransform } from "framer-motion";

export function FloatingChip({label, className, depth, mouse, delay}) {
    //a mayor depth se mueve más y parece más cerca
    const x = useTransform(mouse.x, [-1, 1], [-depth, depth]);
    const y = useTransform(mouse.y, [-1, 1], [-depth, depth]);

    return (
        //Caja exterior: parallax
        <motion.div style={{x, y}} className={`absolute ${className}`}>
            <motion.div animate={{y: [0, -8, 0]}}
            transition={{duration: 4, repeat: Infinity, ease: 'easeInOut', delay}}
            className="w-14 h-14 rounded-xl bg-slate-900/80 border border-cyan-400/20
            flex items-center justify-center text-xs font-mono text-cyabn-300
            shadow-[0_0_20px_rgba(34,211,238,0.15]">
                {label}
            </motion.div>

        </motion.div>
    )
}