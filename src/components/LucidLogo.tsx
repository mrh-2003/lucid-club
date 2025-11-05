import { motion } from "motion/react";

export function LucidLogo() {
  return (
    <div className="flex items-center justify-center gap-2 sm:gap-3">
      {/* Left decorative element */}
      <motion.div
        className="w-8 sm:w-12 md:w-16 h-[2px] bg-gradient-to-r from-transparent via-emerald-300 to-emerald-300"
        style={{
          boxShadow: "0 0 15px rgba(52, 211, 153, 0.8), 0 0 30px rgba(52, 211, 153, 0.5)",
        }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
      />

      {/* Main logo text */}
      <div className="relative">
        {/* Background glow layer */}
        <motion.div
          className="absolute inset-0 blur-2xl opacity-60"
          style={{
            background: "radial-gradient(ellipse, rgba(52, 211, 153, 0.7) 0%, transparent 70%)",
          }}
          animate={{
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Main text with neon effect */}
        <motion.h1
          className="relative text-6xl sm:text-7xl md:text-8xl lg:text-[120px] tracking-[0.1em] sm:tracking-[0.15em] uppercase"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "#6ee7b7",
            textShadow: `
              0 0 10px rgba(52, 211, 153, 1),
              0 0 20px rgba(52, 211, 153, 0.8),
              0 0 30px rgba(52, 211, 153, 0.6),
              0 0 40px rgba(52, 211, 153, 0.5),
              0 0 70px rgba(52, 211, 153, 0.3)
            `,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          LUCID
        </motion.h1>

        {/* Subtle underline */}
        <motion.div
          className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-emerald-300 to-transparent"
          style={{
            boxShadow: "0 0 12px rgba(52, 211, 153, 0.7)",
          }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        />
      </div>

      {/* Right decorative element */}
      <motion.div
        className="w-8 sm:w-12 md:w-16 h-[2px] bg-gradient-to-l from-transparent via-emerald-300 to-emerald-300"
        style={{
          boxShadow: "0 0 15px rgba(52, 211, 153, 0.8), 0 0 30px rgba(52, 211, 153, 0.5)",
        }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
      />
    </div>
  );
}
