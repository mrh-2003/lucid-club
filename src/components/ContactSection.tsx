import { motion } from "motion/react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export function ContactSection() {
  const contactInfo = [
    {
      icon: MapPin,
      label: "Ubicación",
      value: "Av. Nightlife 123, Centro",
    },
    {
      icon: Phone,
      label: "Teléfono",
      value: "+34 91 555 4567",
    },
    {
      icon: Mail,
      label: "Correo",
      value: "vip@lucidclub.com",
    },
    {
      icon: Clock,
      label: "Horario",
      value: "Jue-Dom: 22:00 - 04:00",
    },
  ];

  return (
    <section id="contacto" className="relative py-24 px-4 bg-black">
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
            Contáctanos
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {contactInfo.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  className="flex items-start gap-4 p-6 bg-zinc-900/30 border border-emerald-400/10 hover:border-emerald-400/30 transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center bg-emerald-400/10 border border-emerald-400/30 rounded-full">
                    <Icon className="text-emerald-300" size={20} />
                  </div>
                  <div>
                    <h3 
                      className="text-lg mb-1 tracking-wide"
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        color: "#a7f3d0",
                      }}
                    >
                      {item.label}
                    </h3>
                    <p className="text-emerald-300/70">
                      {item.value}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="bg-zinc-900/30 border border-emerald-400/10 p-8"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 
              className="text-2xl mb-6 tracking-wide"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                color: "#a7f3d0",
              }}
            >
              Envíanos un Mensaje
            </h3>
            <form className="space-y-6">
              <div>
                <label 
                  className="block text-emerald-300/70 text-sm mb-2 tracking-wider uppercase"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                  }}
                >
                  Nombre
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 bg-black/50 border border-emerald-400/20 text-emerald-300 focus:border-emerald-400/50 focus:outline-none transition-colors"
                  placeholder="Tu nombre"
                />
              </div>
              <div>
                <label 
                  className="block text-emerald-300/70 text-sm mb-2 tracking-wider uppercase"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                  }}
                >
                  Correo
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 bg-black/50 border border-emerald-400/20 text-emerald-300 focus:border-emerald-400/50 focus:outline-none transition-colors"
                  placeholder="tu@correo.com"
                />
              </div>
              <div>
                <label 
                  className="block text-emerald-300/70 text-sm mb-2 tracking-wider uppercase"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                  }}
                >
                  Mensaje
                </label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 bg-black/50 border border-emerald-400/20 text-emerald-300 focus:border-emerald-400/50 focus:outline-none transition-colors resize-none"
                  placeholder="Tu mensaje"
                />
              </div>
              <button
                type="submit"
                className="w-full px-8 py-3 bg-emerald-400/20 border border-emerald-400 text-emerald-300 hover:bg-emerald-400/30 transition-all tracking-wider uppercase"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  boxShadow: "0 0 20px rgba(52, 211, 153, 0.3)",
                }}
              >
                Enviar Mensaje
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
