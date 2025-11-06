import { useState, useEffect } from "react";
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
import { AdminLogin } from "./admin/AdminLogin";
import { AdminDashboard } from "./admin/AdminDashboard";

function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const authStatus = localStorage.getItem("adminAuth") === "true";
    setIsAuthenticated(authStatus);
  }, []);

  const login = () => {
    localStorage.setItem("adminAuth", "true");
    setIsAuthenticated(true);
    window.history.pushState({}, "", "/admin/dashboard");
  };

  const logout = () => {
    localStorage.removeItem("adminAuth");
    setIsAuthenticated(false);
    window.history.pushState({}, "", "/admin");
  };

  return { isAuthenticated, login, logout };
}

export default function App() {
  const { isAuthenticated, login, logout } = useAuth();
  const path = window.location.pathname;

  const isLoginPage = path === '/admin';
  const isDashboardPage = path === '/admin/dashboard';
  const isAdminModule = isLoginPage || isDashboardPage;

  if (isAdminModule) {
    if (isAuthenticated && isLoginPage) {
      window.history.replaceState({}, "", "/admin/dashboard");
      return (
        <div className="min-h-screen relative overflow-x-hidden">
          <link 
            href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&display=swap" 
            rel="stylesheet" 
          />
          <AdminDashboard onLogout={logout} />
        </div>
      );
    }
    
    if (isAuthenticated && isDashboardPage) {
      return (
        <div className="min-h-screen relative overflow-x-hidden">
          <link 
            href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&display=swap" 
            rel="stylesheet" 
          />
          <AdminDashboard onLogout={logout} />
        </div>
      );
    }

    if (!isAuthenticated && isDashboardPage) {
      window.history.replaceState({}, "", "/admin");
    }

    if (!isAuthenticated && isLoginPage) {
      return (
        <div className="min-h-screen relative overflow-x-hidden">
          <link 
            href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&display=swap" 
            rel="stylesheet" 
          />
          <AdminLogin onLogin={login} />
        </div>
      );
    }
  }

  return (
    <div className="min-h-screen bg-black relative overflow-x-hidden">
      <link 
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&display=swap" 
        rel="stylesheet" 
      />

      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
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