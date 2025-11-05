import { Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "Eventos", id: "eventos" },
    { label: "Galería", id: "galeria" },
    { label: "Reservas", id: "reservas" },
    { label: "FAQ", id: "faq" },
    { label: "Ubicaciones", id: "ubicaciones" },
    { label: "Nosotros", id: "nosotros" },
    { label: "Contacto", id: "contacto" }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-emerald-400/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div 
            className="text-2xl tracking-[0.2em] uppercase"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: "#6ee7b7",
              textShadow: "0 0 10px rgba(52, 211, 153, 0.6)",
            }}
          >
            LUCID
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-emerald-300/70 hover:text-emerald-300 transition-colors tracking-wider uppercase text-sm"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                }}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#reservas"
              className="px-6 py-2 border border-emerald-400/50 text-emerald-300 hover:bg-emerald-400/10 transition-all tracking-wider uppercase text-sm"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                boxShadow: "0 0 15px rgba(52, 211, 153, 0.2)",
              }}
            >
              Reservar Mesa
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-emerald-300"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black/95 border-t border-emerald-400/10"
          >
            <div className="px-4 py-6 space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="block text-emerald-300/70 hover:text-emerald-300 transition-colors tracking-wider uppercase"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                  }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#reservas"
                className="block w-full text-center px-6 py-2 border border-emerald-400/50 text-emerald-300 hover:bg-emerald-400/10 transition-all tracking-wider uppercase"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                }}
                onClick={() => setMobileMenuOpen(false)}
              >
                Reservar Mesa
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
