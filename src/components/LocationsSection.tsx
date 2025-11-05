import { motion } from "motion/react";
import { MapPin, Phone, Clock } from "lucide-react";

const locations = [
  {
    name: "Lucid Centro",
    address: "Av. Nightlife 123, Distrito Centro",
    city: "Madrid, España 28001",
    phone: "+34 91 555 0100",
    hours: "Jue-Sáb: 22:00 - 04:00",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3037.6317246553595!2d-3.7037901999999997!3d40.4167754!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd422997800a3c81%3A0xc436dec1618c2269!2sMadrid%2C%20Spain!5e0!3m2!1sen!2sus!4v1698765432100!5m2!1sen!2sus",
  },
  {
    name: "Lucid Playa",
    address: "Paseo del Puerto 456, Zona Marina",
    city: "Barcelona, España 08039",
    phone: "+34 93 555 0200",
    hours: "Jue-Sáb: 22:00 - 05:00",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2993.3258183779!2d2.1734034999999997!3d41.3873974!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12a4a2dcd83dfb93%3A0x5146a3fc7721420a!2sBarcelona%2C%20Spain!5e0!3m2!1sen!2sus!4v1698765432100!5m2!1sen!2sus",
  },
  {
    name: "Lucid Ibiza",
    address: "Calle del Sol 789, Zona de Entretenimiento",
    city: "Ibiza, España 07800",
    phone: "+34 971 555 0300",
    hours: "Mié-Sáb: 21:00 - 04:00",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3116.665837179644!2d1.4206571!3d38.9067339!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1299595a7bba166f%3A0xb02e05f5f707ee20!2sIbiza%2C%20Spain!5e0!3m2!1sen!2sus!4v1698765432100!5m2!1sen!2sus",
  },
];

export function LocationsSection() {
  return (
    <section id="ubicaciones" className="relative py-24 px-4 bg-gradient-to-b from-zinc-950 to-black">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto mb-16 text-center">
        <motion.h2
          className="text-4xl sm:text-5xl md:text-6xl tracking-[0.1em] sm:tracking-[0.2em] uppercase mb-4 px-4"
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
          Nuestras Ubicaciones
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
        <motion.p
          className="mt-6 text-emerald-300/70 tracking-wide max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Experimenta la vida nocturna de Lucid en nuestras ubicaciones premium
        </motion.p>
      </div>

      {/* Locations Grid */}
      <div className="max-w-7xl mx-auto space-y-12">
        {locations.map((location, index) => (
          <motion.div
            key={index}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6 group"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            {/* Location Info */}
            <div className="relative p-8 bg-zinc-900/50 border border-emerald-400/20 hover:border-emerald-400/40 transition-all duration-300 rounded-lg order-2 lg:order-1">
              <div className="absolute inset-0 bg-emerald-400/0 group-hover:bg-emerald-400/5 transition-all duration-300 rounded-lg" />
              <div className="relative space-y-6">
                <div>
                  <h3
                    className="text-3xl mb-3 tracking-wide"
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      color: "#6ee7b7",
                      textShadow: "0 0 15px rgba(52, 211, 153, 0.4)",
                    }}
                  >
                    {location.name}
                  </h3>
                  <div className="h-[1px] w-16 bg-gradient-to-r from-emerald-400 to-transparent" />
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="text-emerald-400 mt-1 flex-shrink-0" size={20} />
                    <div>
                      <p className="text-emerald-300/80 tracking-wide">{location.address}</p>
                      <p className="text-emerald-300/80 tracking-wide">{location.city}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone className="text-emerald-400 flex-shrink-0" size={20} />
                    <a
                      href={`tel:${location.phone}`}
                      className="text-emerald-300/80 hover:text-emerald-300 transition-colors tracking-wide"
                    >
                      {location.phone}
                    </a>
                  </div>

                  <div className="flex items-center gap-3">
                    <Clock className="text-emerald-400 flex-shrink-0" size={20} />
                    <p className="text-emerald-300/80 tracking-wide">{location.hours}</p>
                  </div>
                </div>

                <div className="pt-6 border-t border-emerald-400/20 space-y-3">
                  <a
                    href="#reservas"
                    className="block w-full text-center px-6 py-3 border border-emerald-400/30 text-emerald-300 hover:bg-emerald-400/10 hover:border-emerald-400/50 transition-all tracking-wider uppercase"
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                    }}
                  >
                    Reservar Mesa
                  </a>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.address + ' ' + location.city)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center px-6 py-3 border border-emerald-400/20 text-emerald-300/70 hover:text-emerald-300 hover:border-emerald-400/30 transition-all tracking-wider uppercase text-sm"
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                    }}
                  >
                    Cómo Llegar
                  </a>
                </div>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="relative overflow-hidden rounded-lg border border-emerald-400/20 group-hover:border-emerald-400/40 transition-all duration-300 h-[400px] lg:h-auto order-1 lg:order-2">
              <div className="absolute inset-0 bg-emerald-400/5 z-10 pointer-events-none group-hover:bg-emerald-400/10 transition-all duration-300" />
              <iframe
                src={location.mapEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full grayscale-[30%] brightness-75 contrast-125"
                title={`Mapa de ${location.name}`}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
