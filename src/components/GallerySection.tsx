import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function GallerySection() {
  const images = [
    {
      url: "https://images.unsplash.com/photo-1649471323554-aa4cb720261c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuaWdodGNsdWIlMjBwYXJ0eSUyMGRhbmNpbmd8ZW58MXx8fHwxNzYxMDM0Nzc5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Club atmosphere",
      span: "md:col-span-2",
    },
    {
      url: "https://images.unsplash.com/photo-1600542552868-56ed242290e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxESiUyMHR1cm50YWJsZXMlMjBuaWdodHxlbnwxfHx8fDE3NjEwMzQ3ODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "DJ booth",
      span: "",
    },
    {
      url: "https://images.unsplash.com/photo-1704383014662-b6b1799d1bb8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBsb3VuZ2UlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjA5NDIyMDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "VIP lounge",
      span: "",
    },
    {
      url: "https://images.unsplash.com/photo-1649471323554-aa4cb720261c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuaWdodGNsdWIlMjBwYXJ0eSUyMGRhbmNpbmd8ZW58MXx8fHwxNzYxMDM0Nzc5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Dance floor",
      span: "md:col-span-2",
    },
  ];

  return (
    <section id="galeria" className="relative py-24 px-4 bg-gradient-to-b from-zinc-950 to-black">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto mb-16 text-center">
        <motion.h2
          className="text-4xl sm:text-5xl md:text-6xl tracking-[0.2em] uppercase mb-4 px-4"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "#6ee7b7",
            textShadow: "0 0 20px rgba(52, 211, 153, 0.5)",
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Galería
        </motion.h2>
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
      </div>

      {/* Gallery Grid */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {images.map((image, index) => (
            <motion.div
              key={index}
              className={`relative group overflow-hidden ${image.span}`}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <ImageWithFallback
                  src={image.url}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />
                {/* Border */}
                <div className="absolute inset-0 border border-emerald-400/0 group-hover:border-emerald-400/30 transition-all duration-300" />
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-emerald-400/0 group-hover:bg-emerald-400/5 transition-all duration-300" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
