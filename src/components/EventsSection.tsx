import { useState } from "react";
import { motion } from "motion/react";
import { Calendar, Clock, Music, Ticket, User, CreditCard } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { toast } from "sonner@2.0.3";

interface TicketFormData {
  nombre: string;
  email: string;
  telefono: string;
  evento: string;
  cantidad: string;
  metodoPago: string;
}

const eventos = [
  {
    id: "1",
    date: "25 Oct",
    day: "Viernes",
    title: "Noches de Neón",
    dj: "DJ Pulse",
    time: "22:00 - 04:00",
    genre: "House & Techno",
    precio: "30",
  },
  {
    id: "2",
    date: "26 Oct",
    day: "Sábado",
    title: "Euforia",
    dj: "DJ Luna",
    time: "23:00 - 05:00",
    genre: "Progressive & Trance",
    precio: "35",
  },
  {
    id: "3",
    date: "1 Nov",
    day: "Viernes",
    title: "Sueños de Medianoche",
    dj: "DJ Zenith",
    time: "22:00 - 04:00",
    genre: "Deep House",
    precio: "30",
  },
];

export function EventsSection() {
  const [showForm, setShowForm] = useState(false);
  const [selectedEvento, setSelectedEvento] = useState("");
  const [formData, setFormData] = useState<TicketFormData>({
    nombre: "",
    email: "",
    telefono: "",
    evento: "",
    cantidad: "1",
    metodoPago: "",
  });

  const handleOpenForm = (eventoId: string) => {
    setSelectedEvento(eventoId);
    setFormData({ ...formData, evento: eventoId });
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const evento = eventos.find(e => e.id === formData.evento);
    toast.success("¡Entradas compradas exitosamente!", {
      description: `${formData.nombre}, tus ${formData.cantidad} entrada(s) para ${evento?.title} han sido confirmadas.`,
    });
    setShowForm(false);
    setFormData({
      nombre: "",
      email: "",
      telefono: "",
      evento: "",
      cantidad: "1",
      metodoPago: "",
    });
  };

  return (
    <section id="eventos" className="relative py-24 px-4 bg-gradient-to-b from-black to-zinc-950">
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
          Próximos Eventos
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
          className="mt-6 text-emerald-300/70 tracking-wide max-w-2xl mx-auto px-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Asegura tu entrada para las mejores noches de la ciudad
        </motion.p>
      </div>

      {/* Events Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {eventos.map((event, index) => (
          <motion.div
            key={event.id}
            className="relative group overflow-hidden bg-zinc-900/50 border border-emerald-400/20 hover:border-emerald-400/50 transition-all duration-300 cursor-pointer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            onClick={() => handleOpenForm(event.id)}
          >
            {/* Glow Effect on Hover */}
            <div className="absolute inset-0 bg-emerald-400/0 group-hover:bg-emerald-400/5 transition-all duration-300" />
            
            <div className="relative p-6 sm:p-8">
              {/* Date Badge */}
              <div className="flex items-start gap-4 sm:gap-6 mb-6">
                <div className="text-center min-w-[60px]">
                  <div 
                    className="text-3xl sm:text-4xl whitespace-nowrap"
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      color: "#6ee7b7",
                      textShadow: "0 0 15px rgba(52, 211, 153, 0.6)",
                    }}
                  >
                    {event.date}
                  </div>
                  <div className="text-emerald-300/60 text-xs sm:text-sm tracking-wider uppercase">
                    {event.day}
                  </div>
                </div>
                
                <div className="flex-1 min-w-0">
                  <h3 
                    className="text-xl sm:text-2xl mb-2 tracking-wide break-words"
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      color: "#a7f3d0",
                    }}
                  >
                    {event.title}
                  </h3>
                  <p className="text-emerald-300/70 text-sm tracking-wider">
                    {event.dj}
                  </p>
                </div>
              </div>

              {/* Event Details */}
              <div className="space-y-3 pt-4 border-t border-emerald-400/10">
                <div className="flex items-center gap-3 text-emerald-300/60 text-sm">
                  <Clock size={16} className="flex-shrink-0" />
                  <span className="tracking-wide">{event.time}</span>
                </div>
                <div className="flex items-center gap-3 text-emerald-300/60 text-sm">
                  <Music size={16} className="flex-shrink-0" />
                  <span className="tracking-wide break-words">{event.genre}</span>
                </div>
                <div className="flex items-center gap-3 text-emerald-300/60 text-sm">
                  <Ticket size={16} className="flex-shrink-0" />
                  <span className="tracking-wide">
                    Entrada: <span className="text-emerald-300 text-lg">{event.precio}€</span>
                  </span>
                </div>
              </div>

              {/* Buy Button */}
              <button
                className="block w-full text-center mt-6 px-6 py-3 border border-emerald-400/30 text-emerald-300 hover:bg-emerald-400/10 transition-all tracking-wider uppercase text-sm group-hover:border-emerald-400/50"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                }}
              >
                Comprar Entradas
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Ticket Purchase Form Dialog */}
      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent className="bg-zinc-900 border-emerald-400/30 text-emerald-300 max-w-md mx-4 max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle
              className="text-2xl sm:text-3xl tracking-wider uppercase"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                color: "#6ee7b7",
                textShadow: "0 0 15px rgba(52, 211, 153, 0.4)",
              }}
            >
              Comprar Entradas
            </DialogTitle>
          </DialogHeader>
          
          <form onSubmit={handleSubmit} className="space-y-6 mt-4">
            <div className="space-y-2">
              <Label htmlFor="nombre" className="text-emerald-300/80 tracking-wide flex items-center gap-2">
                <User size={16} />
                Nombre Completo
              </Label>
              <Input
                id="nombre"
                required
                value={formData.nombre}
                onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                className="bg-zinc-800 border-emerald-400/30 text-emerald-100 focus:border-emerald-400/60 focus:ring-emerald-400/20"
                placeholder="Ingresa tu nombre"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-emerald-300/80 tracking-wide">Correo Electrónico</Label>
              <Input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="bg-zinc-800 border-emerald-400/30 text-emerald-100 focus:border-emerald-400/60 focus:ring-emerald-400/20"
                placeholder="tu@correo.com"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="telefono" className="text-emerald-300/80 tracking-wide">Número de Teléfono</Label>
              <Input
                id="telefono"
                type="tel"
                required
                value={formData.telefono}
                onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                className="bg-zinc-800 border-emerald-400/30 text-emerald-100 focus:border-emerald-400/60 focus:ring-emerald-400/20"
                placeholder="+34 600 000 000"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="evento" className="text-emerald-300/80 tracking-wide">Evento</Label>
              <Select value={formData.evento} onValueChange={(value) => setFormData({ ...formData, evento: value })}>
                <SelectTrigger className="bg-zinc-800 border-emerald-400/30 text-emerald-100 focus:border-emerald-400/60 focus:ring-emerald-400/20">
                  <SelectValue placeholder="Selecciona un evento" />
                </SelectTrigger>
                <SelectContent className="bg-zinc-800 border-emerald-400/30 text-emerald-100">
                  {eventos.map((evento) => (
                    <SelectItem key={evento.id} value={evento.id} className="focus:bg-emerald-400/10 focus:text-emerald-100">
                      {evento.title} - {evento.date} ({evento.precio}€)
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="cantidad" className="text-emerald-300/80 tracking-wide flex items-center gap-2">
                <Ticket size={16} />
                Cantidad de Entradas
              </Label>
              <Input
                id="cantidad"
                type="number"
                min="1"
                max="10"
                required
                value={formData.cantidad}
                onChange={(e) => setFormData({ ...formData, cantidad: e.target.value })}
                className="bg-zinc-800 border-emerald-400/30 text-emerald-100 focus:border-emerald-400/60 focus:ring-emerald-400/20"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="metodoPago" className="text-emerald-300/80 tracking-wide flex items-center gap-2">
                <CreditCard size={16} />
                Método de Pago
              </Label>
              <Select value={formData.metodoPago} onValueChange={(value) => setFormData({ ...formData, metodoPago: value })}>
                <SelectTrigger className="bg-zinc-800 border-emerald-400/30 text-emerald-100 focus:border-emerald-400/60 focus:ring-emerald-400/20">
                  <SelectValue placeholder="Selecciona método de pago" />
                </SelectTrigger>
                <SelectContent className="bg-zinc-800 border-emerald-400/30 text-emerald-100">
                  <SelectItem value="tarjeta" className="focus:bg-emerald-400/10 focus:text-emerald-100">Tarjeta de Crédito/Débito</SelectItem>
                  <SelectItem value="paypal" className="focus:bg-emerald-400/10 focus:text-emerald-100">PayPal</SelectItem>
                  <SelectItem value="transferencia" className="focus:bg-emerald-400/10 focus:text-emerald-100">Transferencia Bancaria</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="pt-4 border-t border-emerald-400/20">
              <div className="flex justify-between mb-4">
                <span className="text-emerald-300/80 tracking-wide">Total:</span>
                <span 
                  className="text-xl sm:text-2xl"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    color: "#6ee7b7",
                  }}
                >
                  {eventos.find(e => e.id === formData.evento)?.precio && formData.cantidad 
                    ? `${parseInt(eventos.find(e => e.id === formData.evento)?.precio || '0') * parseInt(formData.cantidad)}€`
                    : '0€'}
                </span>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full bg-emerald-400/20 hover:bg-emerald-400/30 border border-emerald-400/50 text-emerald-100 tracking-wider uppercase"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                textShadow: "0 0 10px rgba(52, 211, 153, 0.3)",
              }}
            >
              Confirmar Compra
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  );
}
