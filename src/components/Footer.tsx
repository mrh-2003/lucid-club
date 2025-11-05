import { Instagram, Facebook, Twitter } from "lucide-react";

// TikTok SVG Icon Component
const TikTokIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    width="18"
    height="18"
  >
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z" />
  </svg>
);

export function Footer() {
  return (
    <footer className="relative bg-zinc-950 border-t border-emerald-400/10 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div 
              className="text-3xl tracking-[0.2em] uppercase mb-4"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                color: "#6ee7b7",
                textShadow: "0 0 10px rgba(52, 211, 153, 0.6)",
              }}
            >
              LUCID
            </div>
            <p 
              className="text-emerald-300/60 text-sm tracking-wider"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
              }}
            >
              Donde los sueños se encuentran con la realidad
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 
              className="text-emerald-300 tracking-wider uppercase mb-4"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
              }}
            >
              Enlaces Rápidos
            </h4>
            <ul className="space-y-2">
              {[
                { label: "Eventos", id: "eventos" },
                { label: "Galería", id: "galeria" },
                { label: "Reservas", id: "reservas" },
                { label: "Nosotros", id: "nosotros" },
                { label: "Contacto", id: "contacto" }
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-emerald-300/60 hover:text-emerald-300 transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 
              className="text-emerald-300 tracking-wider uppercase mb-4"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
              }}
            >
              Síguenos
            </h4>
            <div className="flex flex-wrap gap-4">
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center border border-emerald-400/30 text-emerald-300 hover:bg-emerald-400/10 hover:border-emerald-400/50 transition-all"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center border border-emerald-400/30 text-emerald-300 hover:bg-emerald-400/10 hover:border-emerald-400/50 transition-all"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center border border-emerald-400/30 text-emerald-300 hover:bg-emerald-400/10 hover:border-emerald-400/50 transition-all"
              >
                <Twitter size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center border border-emerald-400/30 text-emerald-300 hover:bg-emerald-400/10 hover:border-emerald-400/50 transition-all"
              >
                <TikTokIcon />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-emerald-400/10 text-center">
          <p className="text-emerald-300/50 text-sm">
            © 2025 Lucid Nightclub. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
