import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Sparkles, Users, Trophy } from "lucide-react";

const aboutImages = [
  "https://images.unsplash.com/photo-1704383014662-b6b1799d1bb8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBsb3VuZ2UlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjA5NDIyMDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1673512703111-c38c42a1f1a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBuaWdodGNsdWIlMjBpbnRlcmlvciUyMGxpZ2h0c3xlbnwxfHx8fDE3NjIyMjMzODd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1744314080490-ed41f6319475?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuaWdodGNsdWIlMjBwYXJ0eSUyMGNyb3dkJTIwZGFuY2luZ3xlbnwxfHx8fDE3NjIyMjMzODd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
];

export function AboutSection() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % aboutImages.length);
    }, 4000); // Change image every 4 seconds

    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: Sparkles,
      title: "Experiencia Premium",
      description: "Sistema de sonido e iluminación de última generación que transforma tu noche",
    },
    {
      icon: Users,
      title: "Servicio VIP",
      description: "Mesas exclusivas y servicio de botellas para una experiencia elevada",
    },
    {
      icon: Trophy,
      title: "DJs de Clase Mundial",
      description: "Talento internacional y local con los mejores ritmos",
    },
  ];

  return (
    <section id="nosotros" className="relative py-24 px-4 bg-zinc-950">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2
            className="text-4xl sm:text-5xl md:text-6xl tracking-[0.2em] uppercase mb-4 px-4"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: "#6ee7b7",
              textShadow: "0 0 20px rgba(52, 211, 153, 0.5)",
            }}
          >
            Experimenta Lucid
          </h2>
          <motion.div
            className="w-24 h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent mx-auto"
            style={{
              boxShadow: "0 0 10px rgba(52, 211, 153, 0.6)",
            }}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Carousel Image */}
          <motion.div
            className="relative group"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentImageIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1 }}
                  className="relative"
                >
                  <ImageWithFallback
                    src={aboutImages[currentImageIndex]}
                    alt="Luxury lounge interior"
                    className="w-full h-[400px] sm:h-[500px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute inset-0 border border-emerald-400/20" />
                </motion.div>
              </AnimatePresence>
            </div>
            {/* Glow effect */}
            <div 
              className="absolute -inset-1 bg-emerald-400/10 blur-xl -z-10 group-hover:bg-emerald-400/20 transition-all duration-500"
            />
          </motion.div>

          {/* Content */}
          <motion.div
            className="space-y-6 px-4 lg:px-0"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p 
              className="text-emerald-300/80 text-base sm:text-lg leading-relaxed"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
              }}
            >
              Entra en un reino donde la sofisticación se encuentra con la energía vibrante. Lucid no es solo una discoteca—es una experiencia inmersiva que desdibuja las líneas entre la realidad y la fantasía.
            </p>
            <p 
              className="text-emerald-300/70 text-sm sm:text-base leading-relaxed"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
              }}
            >
              Con ingeniería de sonido de vanguardia, instalaciones de luz hipnotizantes y una atmósfera que pulsa con vida, hemos creado un espacio donde cada noche se convierte en un recuerdo que vale la pena guardar.
            </p>
            <p 
              className="text-emerald-300/70 text-sm sm:text-base leading-relaxed"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
              }}
            >
              Nuestra alineación cuidadosamente seleccionada de DJs de renombre mundial y talento emergente asegura que la música nunca se detenga y la energía nunca se desvanezca.
            </p>
          </motion.div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                className="text-center p-6 sm:p-8 bg-zinc-900/30 border border-emerald-400/10 hover:border-emerald-400/30 transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 mb-6 bg-emerald-400/10 border border-emerald-400/30 rounded-full">
                  <Icon className="text-emerald-300" size={28} />
                </div>
                <h3 
                  className="text-lg sm:text-xl mb-3 tracking-wide break-words"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    color: "#a7f3d0",
                  }}
                >
                  {feature.title}
                </h3>
                <p className="text-emerald-300/60 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
