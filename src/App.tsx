import { Navigation } from "./components/Navigation";
import { HeroSection } from "./components/HeroSection";
import { EventsSection } from "./components/EventsSection";
import { AboutSection } from "./components/AboutSection";
import { GallerySection } from "./components/GallerySection";
import { ReservationSection } from "./components/ReservationSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { FAQSection } from "./components/FAQSection";
import { LocationsSection } from "./components/LocationsSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { Toaster } from "./components/ui/sonner";

export default function App() {
  return (
    <div className="min-h-screen bg-black relative overflow-x-hidden">
      {/* Google Font */}
      <link 
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&display=swap" 
        rel="stylesheet" 
      />

      {/* Dynamic LED Background Lighting Effect */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Animated gradient blobs */}
        <div 
          className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse"
          style={{
            animation: "float 20s ease-in-out infinite, pulse 8s ease-in-out infinite",
          }}
        />
        <div 
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-3xl"
          style={{
            animation: "float-reverse 25s ease-in-out infinite, pulse 10s ease-in-out infinite 2s",
          }}
        />
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-3xl"
          style={{
            animation: "float-slow 30s ease-in-out infinite, pulse 12s ease-in-out infinite 4s",
          }}
        />
        <div 
          className="absolute bottom-0 left-1/3 w-80 h-80 bg-emerald-400/8 rounded-full blur-3xl"
          style={{
            animation: "float 18s ease-in-out infinite 3s, pulse 9s ease-in-out infinite 1s",
          }}
        />
      </div>

      {/* Add animation keyframes */}
      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          25% {
            transform: translate(50px, -50px) scale(1.1);
          }
          50% {
            transform: translate(-30px, -80px) scale(0.95);
          }
          75% {
            transform: translate(-60px, 30px) scale(1.05);
          }
        }

        @keyframes float-reverse {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          25% {
            transform: translate(-50px, 50px) scale(1.05);
          }
          50% {
            transform: translate(30px, 80px) scale(0.9);
          }
          75% {
            transform: translate(60px, -30px) scale(1.1);
          }
        }

        @keyframes float-slow {
          0%, 100% {
            transform: translate(-50%, -50%) scale(1);
          }
          33% {
            transform: translate(calc(-50% + 40px), calc(-50% - 60px)) scale(1.08);
          }
          66% {
            transform: translate(calc(-50% - 40px), calc(-50% + 40px)) scale(0.92);
          }
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 0.3;
          }
          50% {
            opacity: 0.6;
          }
        }
      `}</style>

      {/* Main content with higher z-index */}
      <div className="relative z-10">
        <Navigation />
        <HeroSection />
        <EventsSection />
        <AboutSection />
        <GallerySection />
        <ReservationSection />
        <TestimonialsSection />
        <FAQSection />
        <LocationsSection />
        <ContactSection />
        <Footer />
      </div>

      <Toaster 
        theme="dark"
        toastOptions={{
          style: {
            background: '#18181b',
            border: '1px solid rgba(52, 211, 153, 0.3)',
            color: '#6ee7b7',
          },
        }}
      />
    </div>
  );
}
