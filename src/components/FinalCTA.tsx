import { MessageCircle } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/51989680006?text=Hola%2C%20deseo%20informaci%C3%B3n.";

const FinalCTA = () => (
  <section id="contacto" className="relative overflow-hidden section-padding">
    <div className="absolute inset-0 bg-gm-darker" />
    <div className="absolute inset-0">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gm-red to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gm-red/5 blur-[120px]" />
    </div>
    <div className="container-main relative z-10 text-center">
      <h2 className="heading-display text-4xl text-foreground md:text-6xl lg:text-7xl">
        RESERVA TU FECHA
        <br />
        <span className="text-gm-red">AHORA</span>
      </h2>
      <p className="mx-auto mt-6 max-w-lg text-lg text-muted-foreground">
        Escríbenos hoy y recibe una cotización personalizada para tu evento. ¡Sin compromiso!
      </p>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-cta mt-8 animate-glow-pulse"
      >
        <MessageCircle size={22} />
        Cotizar por WhatsApp
      </a>
    </div>
  </section>
);

export default FinalCTA;
