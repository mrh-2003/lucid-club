import { useState } from "react";
import { motion } from "motion/react";
import { Calendar } from "./ui/calendar";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Button } from "./ui/button";
import { Calendar as CalendarIcon, Clock, Users, MapPin } from "lucide-react";
import { toast } from "sonner@2.0.3";

const venues = [
  { id: "madrid", name: "Lucid Madrid", address: "Calle Gran Vía, 25" },
  { id: "barcelona", name: "Lucid Barcelona", address: "Passeig de Gràcia, 10" },
  { id: "valencia", name: "Lucid Valencia", address: "Plaza del Ayuntamiento, 5" },
];

const timeSlots = [
  "20:00", "20:30", "21:00", "21:30",
  "22:00", "22:30", "23:00", "23:30",
  "00:00", "00:30", "01:00", "01:30"
];

export function ReservationSection() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedVenue, setSelectedVenue] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    guests: "2",
  });

  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date);
    if (date) {
      setStep(2);
    }
  };

  const handleVenueSelect = (venueId: string) => {
    setSelectedVenue(venueId);
    setStep(3);
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const venue = venues.find(v => v.id === selectedVenue);
    toast.success("¡Mesa reservada con éxito!", {
      description: `${formData.name}, tu mesa para ${formData.guests} personas está reservada en ${venue?.name} el ${selectedDate?.toLocaleDateString('es-ES')} a las ${selectedTime}.`,
    });
    setShowForm(false);
    setSelectedDate(undefined);
    setSelectedVenue("");
    setSelectedTime("");
    setStep(1);
    setFormData({ name: "", email: "", phone: "", guests: "2" });
  };

  const resetSelection = () => {
    setStep(1);
    setSelectedDate(undefined);
    setSelectedVenue("");
    setSelectedTime("");
  };

  return (
    <section id="reservas" className="relative py-24 px-4 bg-gradient-to-b from-zinc-950 to-black">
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
          Reservar Mesa VIP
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
          Reserva tu experiencia VIP en tres sencillos pasos
        </motion.p>
      </div>

      {/* Progress Indicator */}
      <div className="max-w-3xl mx-auto mb-12">
        <div className="flex items-center justify-center gap-4">
          <div className={`flex items-center gap-2 ${step >= 1 ? 'text-emerald-400' : 'text-emerald-400/30'}`}>
            <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-sm ${step >= 1 ? 'border-emerald-400 bg-emerald-400/20' : 'border-emerald-400/30'}`}>
              1
            </div>
            <span className="hidden sm:inline text-sm tracking-wide">Fecha</span>
          </div>
          <div className={`h-[2px] w-12 sm:w-24 ${step >= 2 ? 'bg-emerald-400' : 'bg-emerald-400/30'}`} />
          <div className={`flex items-center gap-2 ${step >= 2 ? 'text-emerald-400' : 'text-emerald-400/30'}`}>
            <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-sm ${step >= 2 ? 'border-emerald-400 bg-emerald-400/20' : 'border-emerald-400/30'}`}>
              2
            </div>
            <span className="hidden sm:inline text-sm tracking-wide">Sede</span>
          </div>
          <div className={`h-[2px] w-12 sm:w-24 ${step >= 3 ? 'bg-emerald-400' : 'bg-emerald-400/30'}`} />
          <div className={`flex items-center gap-2 ${step >= 3 ? 'text-emerald-400' : 'text-emerald-400/30'}`}>
            <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-sm ${step >= 3 ? 'border-emerald-400 bg-emerald-400/20' : 'border-emerald-400/30'}`}>
              3
            </div>
            <span className="hidden sm:inline text-sm tracking-wide">Horario</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Step 1: Calendar */}
        {step === 1 && (
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative p-8 bg-zinc-900/50 border border-emerald-400/20 rounded-lg max-w-fit">
              <div className="absolute inset-0 bg-emerald-400/5 rounded-lg" />
              <div className="relative">
                <h3 className="text-xl sm:text-2xl mb-6 tracking-wider uppercase text-center text-emerald-300" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  Selecciona una Fecha
                </h3>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={handleDateSelect}
                  disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                  className="rounded-md"
                  classNames={{
                    months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
                    month: "space-y-4",
                    caption: "flex justify-center pt-1 relative items-center",
                    caption_label: "text-emerald-300 tracking-wider uppercase text-sm",
                    nav: "space-x-1 flex items-center",
                    nav_button: "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100 border border-emerald-400/20 hover:border-emerald-400/40 text-emerald-300",
                    nav_button_previous: "absolute left-1",
                    nav_button_next: "absolute right-1",
                    table: "w-full border-collapse space-y-1",
                    head_row: "flex",
                    head_cell: "text-emerald-300/60 rounded-md w-9 uppercase text-xs",
                    row: "flex w-full mt-2",
                    cell: "h-9 w-9 text-center text-sm p-0 relative [&:has([aria-selected].day-range-end)]:rounded-r-md [&:has([aria-selected].day-outside)]:bg-emerald-400/10 [&:has([aria-selected])]:bg-emerald-400/10 first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
                    day: "h-9 w-9 p-0 text-emerald-300/80 hover:bg-emerald-400/20 hover:text-emerald-300 rounded-md transition-colors",
                    day_range_end: "day-range-end",
                    day_selected: "bg-emerald-400/30 text-emerald-100 hover:bg-emerald-400/40 hover:text-emerald-100 border border-emerald-400/50 shadow-[0_0_10px_rgba(52,211,153,0.3)]",
                    day_today: "bg-zinc-800 text-emerald-400",
                    day_outside: "day-outside text-emerald-300/20 opacity-50 aria-selected:bg-emerald-400/10 aria-selected:text-emerald-300/20 aria-selected:opacity-30",
                    day_disabled: "text-emerald-300/20 opacity-50",
                    day_range_middle: "aria-selected:bg-emerald-400/10 aria-selected:text-emerald-300",
                    day_hidden: "invisible",
                  }}
                />
              </div>
            </div>
          </motion.div>
        )}

        {/* Step 2: Venue Selection */}
        {step === 2 && (
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl sm:text-2xl tracking-wider uppercase text-emerald-300" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  Selecciona una Sede
                </h3>
                <button
                  onClick={resetSelection}
                  className="text-emerald-300/60 hover:text-emerald-300 text-sm tracking-wide"
                >
                  Cambiar Fecha
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {venues.map((venue, index) => (
                  <motion.button
                    key={venue.id}
                    onClick={() => handleVenueSelect(venue.id)}
                    className="relative group p-8 bg-zinc-900/50 border border-emerald-400/20 hover:border-emerald-400/50 transition-all duration-300 text-left"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    whileHover={{ y: -5 }}
                  >
                    <div className="absolute inset-0 bg-emerald-400/0 group-hover:bg-emerald-400/5 transition-all duration-300" />
                    <div className="relative">
                      <MapPin className="text-emerald-400 mb-4" size={32} />
                      <h4 className="text-lg sm:text-xl mb-2 text-emerald-300 tracking-wide break-words" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                        {venue.name}
                      </h4>
                      <p className="text-emerald-300/60 text-sm break-words">{venue.address}</p>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Step 3: Time Selection */}
        {step === 3 && (
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="max-w-4xl mx-auto">
              <div className="relative p-8 bg-zinc-900/50 border border-emerald-400/20 rounded-lg">
                <div className="absolute inset-0 bg-emerald-400/5 rounded-lg" />
                <div className="relative">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <Clock className="text-emerald-400" size={24} />
                      <h3
                        className="text-xl sm:text-2xl tracking-wider uppercase"
                        style={{
                          fontFamily: "'Cormorant Garamond', serif",
                          color: "#a7f3d0",
                        }}
                      >
                        Horarios Disponibles
                      </h3>
                    </div>
                    <button
                      onClick={resetSelection}
                      className="text-emerald-300/60 hover:text-emerald-300 text-sm tracking-wide"
                    >
                      Reiniciar
                    </button>
                  </div>

                  <div className="mb-6 p-4 bg-zinc-800/50 border border-emerald-400/10 rounded">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-emerald-300/70 text-sm">
                      <span><strong>Fecha:</strong> {selectedDate?.toLocaleDateString('es-ES')}</span>
                      <span className="hidden sm:inline">|</span>
                      <span><strong>Sede:</strong> {venues.find(v => v.id === selectedVenue)?.name}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                    {timeSlots.map((time, index) => (
                      <motion.button
                        key={time}
                        onClick={() => handleTimeSelect(time)}
                        className={`px-4 py-3 border border-emerald-400/30 text-emerald-300 hover:bg-emerald-400/10 hover:border-emerald-400/50 transition-all tracking-wide text-sm ${
                          selectedTime === time ? "bg-emerald-400/20 border-emerald-400/60" : ""
                        }`}
                        style={{
                          fontFamily: "'Cormorant Garamond', serif",
                        }}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: index * 0.03 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {time}
                      </motion.button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Reservation Form Dialog */}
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
              Completar Reserva
            </DialogTitle>
          </DialogHeader>
          
          <form onSubmit={handleSubmit} className="space-y-6 mt-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-emerald-300/80 tracking-wide">Nombre Completo</Label>
              <Input
                id="name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
              <Label htmlFor="phone" className="text-emerald-300/80 tracking-wide">Número de Teléfono</Label>
              <Input
                id="phone"
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="bg-zinc-800 border-emerald-400/30 text-emerald-100 focus:border-emerald-400/60 focus:ring-emerald-400/20"
                placeholder="+34 600 000 000"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="guests" className="text-emerald-300/80 tracking-wide flex items-center gap-2">
                <Users size={16} />
                Número de Personas
              </Label>
              <Input
                id="guests"
                type="number"
                min="1"
                max="20"
                required
                value={formData.guests}
                onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                className="bg-zinc-800 border-emerald-400/30 text-emerald-100 focus:border-emerald-400/60 focus:ring-emerald-400/20"
              />
            </div>

            <div className="pt-4 border-t border-emerald-400/20 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-emerald-300/60">Fecha:</span>
                <span className="text-emerald-300">{selectedDate?.toLocaleDateString('es-ES')}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-emerald-300/60">Sede:</span>
                <span className="text-emerald-300 text-right break-words">{venues.find(v => v.id === selectedVenue)?.name}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-emerald-300/60">Hora:</span>
                <span className="text-emerald-300">{selectedTime}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-emerald-300/60">Personas:</span>
                <span className="text-emerald-300">{formData.guests}</span>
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
              Confirmar Reserva
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  );
}
