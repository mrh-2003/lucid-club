import { useState } from "react";
import { motion } from "motion/react";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { LucidLogo } from "../components/LucidLogo";

interface AdminLoginProps {
  onLogin: () => void;
}

export function AdminLogin({ onLogin }: AdminLoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (email === "admin@lucid.com" && password === "password") {
      onLogin();
    } else {
      setError("Credenciales inválidas. Inténtalo de nuevo.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-950 px-4 py-16">
      <div className="absolute inset-0 z-0 bg-black/70" />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-black/50 via-transparent to-black" />
      
      <motion.div
        className="relative z-10 w-full max-w-md"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="mb-12 text-center">
          <LucidLogo />
          <h2 
            className="mt-6 text-emerald-300/80 tracking-[0.2em] uppercase text-sm"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Panel de Administración
          </h2>
        </div>

        <Card 
          className="bg-zinc-900/80 border-emerald-400/20 backdrop-blur-sm"
          style={{ padding: "2rem", boxShadow: "0 0 30px rgba(52, 211, 153, 0.2)" }}
        >
          <CardHeader className="text-center">
            <CardTitle 
              className="text-3xl tracking-wider uppercase text-emerald-300" 
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Iniciar Sesión
            </CardTitle>
            <CardDescription className="text-emerald-300/60">
              Accede para gestionar el contenido del club.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <Input
                  id="email"
                  type="email"
                  placeholder="Correo electrónico"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-zinc-800 border-emerald-400/30 text-emerald-100 placeholder:text-emerald-300/50 focus-visible:border-emerald-400/60 focus-visible:ring-emerald-400/20"
                />
              </div>
              <div className="space-y-2">
                <Input
                  id="password"
                  type="password"
                  placeholder="Contraseña"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-zinc-800 border-emerald-400/30 text-emerald-100 placeholder:text-emerald-300/50 focus-visible:border-emerald-400/60 focus-visible:ring-emerald-400/20"
                />
              </div>

              {error && (
                <p className="text-sm text-destructive text-center">{error}</p>
              )}

              <Button
                type="submit"
                className="w-full bg-emerald-400/20 hover:bg-emerald-400/30 border border-emerald-400/50 text-emerald-100 tracking-wider uppercase"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                Acceder al Panel
              </Button>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}