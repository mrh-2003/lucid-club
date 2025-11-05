import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Carlos Mendoza",
    role: "Influencer de Música Electrónica",
    image: "https://images.unsplash.com/photo-1581065178047-8ee15951ede6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHBvcnRyYWl0JTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc2MjE0NDI1N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    quote: "Lucid ha redefinido la experiencia nocturna en la ciudad. La calidad del sonido y la atmósfera son incomparables. Cada visita es una experiencia única e inolvidable.",
  },
  {
    name: "María Rodríguez",
    role: "DJ Residente Internacional",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyN3x8YnVzaW5lc3MlMjBwb3J0cmFpdCUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NjIyMjQwOTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    quote: "Como DJ, he tocado en muchos lugares, pero Lucid es especial. La energía del público y la producción técnica crean la combinación perfecta para una noche mágica.",
  },
  {
    name: "David Torres",
    role: "Crítico de Vida Nocturna",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBwb3J0cmFpdCUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NjIyMjQxMTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    quote: "Lucid establece el estándar para la vida nocturna de lujo. La atención al detalle, desde el diseño hasta el servicio VIP, es excepcional. Un destino imprescindible.",
  },
];

export function TestimonialsSection() {
  return (
    <section className="relative py-24 px-4 bg-gradient-to-b from-zinc-950 to-black overflow-hidden">
      {/* Background Glow Effect */}
      <div className="absolute inset-0 bg-emerald-400/5 blur-3xl" />
      
      <div className="max-w-7xl mx-auto relative">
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
            Lo Que Dicen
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
          <motion.p
            className="mt-6 text-emerald-300/70 tracking-wide max-w-2xl mx-auto px-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Testimonios de quienes han experimentado la magia de Lucid
          </motion.p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="relative group bg-zinc-900/50 border border-emerald-400/20 hover:border-emerald-400/40 transition-all duration-300 p-8 overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -5 }}
            >
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-emerald-400/0 group-hover:bg-emerald-400/5 transition-all duration-300" />
              
              {/* Quote Icon */}
              <div className="relative mb-6">
                <Quote className="text-emerald-400/30" size={48} />
              </div>

              {/* Testimonial Text */}
              <p 
                className="relative text-emerald-300/80 text-sm sm:text-base leading-relaxed mb-6"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                }}
              >
                "{testimonial.quote}"
              </p>

              {/* Author Info */}
              <div className="relative flex items-center gap-4 pt-6 border-t border-emerald-400/10">
                <div className="relative w-16 h-16 flex-shrink-0">
                  <ImageWithFallback
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-full h-full object-cover rounded-full border-2 border-emerald-400/30"
                  />
                  <div className="absolute inset-0 rounded-full shadow-[0_0_15px_rgba(52,211,153,0.2)]" />
                </div>
                <div className="min-w-0">
                  <h4 
                    className="text-emerald-300 tracking-wide break-words"
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                    }}
                  >
                    {testimonial.name}
                  </h4>
                  <p className="text-emerald-300/60 text-sm tracking-wide break-words">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
