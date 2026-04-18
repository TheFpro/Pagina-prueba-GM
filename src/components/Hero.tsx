import { MessageCircle } from "lucide-react";
import heroImg from "@/assets/hero-gymkhana.jpg";

const WHATSAPP_URL = "https://wa.me/51989680006?text=Hola%2C%20deseo%20informaci%C3%B3n.";

const Hero = () => (
  <section id="inicio" className="relative min-h-screen flex items-center overflow-hidden">
    <img
      src={heroImg}
      alt="Evento de gymkhana"
      className="absolute inset-0 h-full w-full object-cover"
      width={1920}
      height={1080}
    />
    <div className="absolute inset-0 bg-gradient-to-r from-gm-darker via-gm-darker/80 to-transparent" />
    <div className="absolute inset-0 bg-gradient-to-t from-gm-darker via-transparent to-gm-darker/40" />

    <div className="relative z-10 container-main w-full px-4 md:px-8 pt-24">
      <div className="max-w-2xl space-y-6 animate-fade-in-up">
        <div className="glow-line" />
        <h1 className="heading-display text-5xl leading-none text-foreground md:text-7xl lg:text-8xl">
          Gymkhanas que se viven,
          <br />
          <span className="text-gm-red">no se olvidan</span>
        </h1>
        <p className="text-lg text-muted-foreground md:text-xl max-w-lg">
          Eventos corporativos, familiares y escolares con juegos épicos, animación profesional y diversión garantizada.
        </p>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-cta animate-glow-pulse"
        >
          <MessageCircle size={20} />
          Cotizar por WhatsApp
        </a>
      </div>
    </div>
  </section>
);

export default Hero;
