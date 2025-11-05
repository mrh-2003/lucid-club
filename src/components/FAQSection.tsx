import { motion } from "motion/react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";
import { HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "¿Cuál es el código de vestimenta en Lucid?",
    answer: "Mantenemos un código de vestimenta elegante. Se requiere ropa casual inteligente a elegante. Recomendamos zapatos de vestir, camisas con cuello y vestidos de cóctel. No se permite ropa deportiva, pantalones cortos, sandalias ni gorras de béisbol.",
  },
  {
    question: "¿Cuáles son los horarios de apertura?",
    answer: "Lucid está abierto de jueves a sábado de 22:00 a 04:00. Los eventos especiales pueden tener horarios diferentes - consulta nuestra sección de Eventos para más detalles.",
  },
  {
    question: "¿Necesito una reserva?",
    answer: "Si bien aceptamos visitas sin cita previa según disponibilidad, recomendamos hacer una reserva para garantizar la entrada y el servicio de mesa. Las mesas VIP y el servicio de botellas requieren reservas anticipadas.",
  },
  {
    question: "¿Cuál es el requisito de edad?",
    answer: "Lucid es estrictamente para mayores de 21 años. Se requiere identificación válida emitida por el gobierno para entrar. No aceptamos identificaciones vencidas ni licencias temporales.",
  },
  {
    question: "¿Hay un cargo de entrada?",
    answer: "Los cargos de entrada varían según la noche y el evento. Normalmente oscilan entre 20€ y 40€. La lista de invitados y las reservas de mesa pueden incluir entrada gratuita - contáctanos para más detalles.",
  },
  {
    question: "¿Ofrecen servicio de botellas?",
    answer: "Sí, ofrecemos servicio de botellas premium con reservas de mesa VIP. Los paquetes incluyen licores premium, mezcladores, servidor dedicado y asientos reservados. El gasto mínimo varía según la ubicación y el día.",
  },
  {
    question: "¿Puedo organizar un evento privado en Lucid?",
    answer: "¡Absolutamente! Ofrecemos alquiler completo del local y espacios semiprivados para cumpleaños, eventos corporativos y ocasiones especiales. Contacta a nuestro equipo de eventos para paquetes personalizados.",
  },
  {
    question: "¿Qué métodos de pago aceptan?",
    answer: "Aceptamos todas las principales tarjetas de crédito (Visa, Mastercard, Amex, Discover) y efectivo. Se requiere una tarjeta de crédito para abrir una cuenta. Se agrega automáticamente un 20% de propina a todo el servicio de botellas.",
  },
  {
    question: "¿Hay estacionamiento disponible?",
    answer: "El servicio de valet está disponible en todas las ubicaciones. También hay estacionamiento en la calle y garajes cercanos disponibles. Recomendamos servicios de viaje compartido para su seguridad y comodidad.",
  },
  {
    question: "¿Puedo entrar en la lista de invitados?",
    answer: "La disponibilidad de la lista de invitados varía según la noche. Síguenos en las redes sociales o contacta directamente con la ubicación específica para conocer las oportunidades y requisitos de la lista de invitados.",
  },
];

export function FAQSection() {
  return (
    <section id="faq" className="relative py-24 px-4 bg-gradient-to-b from-black to-zinc-950">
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
          Preguntas Frecuentes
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
          Todo lo que necesitas saber sobre tu experiencia en Lucid
        </motion.p>
      </div>

      {/* FAQ Accordion */}
      <motion.div
        className="max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="relative p-8 bg-zinc-900/50 border border-emerald-400/20 rounded-lg">
          <div className="absolute inset-0 bg-emerald-400/5 rounded-lg" />
          <div className="relative">
            <Accordion type="single" collapsible className="w-full space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="border border-emerald-400/20 rounded-lg px-6 data-[state=open]:border-emerald-400/40 transition-colors"
                >
                  <AccordionTrigger
                    className="text-left hover:no-underline group py-6"
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                    }}
                  >
                    <div className="flex items-start gap-4 pr-4">
                      <HelpCircle 
                        className="text-emerald-400 mt-1 flex-shrink-0 group-hover:text-emerald-300 transition-colors" 
                        size={20} 
                      />
                      <span 
                        className="text-lg tracking-wide text-emerald-300 group-hover:text-emerald-200 transition-colors"
                      >
                        {faq.question}
                      </span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-emerald-300/70 leading-relaxed pb-6 pl-10 pr-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </motion.div>

      {/* Still Have Questions CTA */}
      <motion.div
        className="max-w-4xl mx-auto mt-12 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <p className="text-emerald-300/60 tracking-wide mb-6">
          ¿Todavía tienes preguntas? Estamos aquí para ayudarte.
        </p>
        <a
          href="#contacto"
          className="inline-block px-8 py-3 border border-emerald-400/30 text-emerald-300 hover:bg-emerald-400/10 hover:border-emerald-400/50 transition-all tracking-wider uppercase"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
          }}
        >
          Contáctanos
        </a>
      </motion.div>
    </section>
  );
}
