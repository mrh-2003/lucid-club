import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { LucidLogo } from "./LucidLogo";
import { ChevronDown } from "lucide-react";

const heroImages = [
  "https://images.unsplash.com/photo-1649471323554-aa4cb720261c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuaWdodGNsdWIlMjBwYXJ0eSUyMGRhbmNpbmd8ZW58MXx8fHwxNzYxMDM0Nzc5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1744314080490-ed41f6319475?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuaWdodGNsdWIlMjBwYXJ0eSUyMGNyb3dkJTIwZGFuY2luZ3xlbnwxfHx8fDE3NjIyMjMzODd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1673512703111-c38c42a1f1a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBuaWdodGNsdWIlMjBpbnRlcmlvciUyMGxpZ2h0c3xlbnwxfHx8fDE3NjIyMjMzODd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1614836907503-80eac58a043a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaiUyMG1peGluZyUyMG11c2ljJTIwZmVzdGl2YWx8ZW58MXx8fHwxNzYyMjIzMzg3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
];

export function HeroSection() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background Images */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentImageIndex}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
        >
          <img
            src={heroImages[currentImageIndex]}
            alt="Nightclub atmosphere"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/70" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black" />
        </motion.div>
      </AnimatePresence>

      {/* Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(52, 211, 153, 0.3) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(52, 211, 153, 0.3) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <LucidLogo />
        </motion.div>

        <motion.p
          className="mt-8 text-emerald-300/80 tracking-[0.2em] sm:tracking-[0.3em] uppercase text-xs sm:text-sm md:text-base px-4"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            textShadow: "0 0 15px rgba(52, 211, 153, 0.5)",
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          Donde los Sueños Se Encuentran con la Realidad
        </motion.p>

        <motion.div
          className="mt-12 flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <a
            href="#eventos"
            className="w-full sm:w-auto px-8 py-3 bg-emerald-400/20 border border-emerald-400 text-emerald-300 hover:bg-emerald-400/30 transition-all tracking-wider uppercase text-sm"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              boxShadow: "0 0 20px rgba(52, 211, 153, 0.3)",
            }}
          >
            Ver Eventos
          </a>
          <a
            href="#reservas"
            className="w-full sm:w-auto px-8 py-3 border border-emerald-400/50 text-emerald-300 hover:bg-emerald-400/10 transition-all tracking-wider uppercase text-sm"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
            }}
          >
            Reservar Mesa VIP
          </a>
        </motion.div>

        <motion.p
          className="mt-16 text-emerald-300/60 tracking-widest uppercase text-xs px-4"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          Abierto Jueves - Domingo | 22:00 - 04:00
        </motion.p>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown className="text-emerald-300/50" size={32} />
      </motion.div>
    </section>
  );
}
