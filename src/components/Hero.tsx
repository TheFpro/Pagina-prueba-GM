import { MessageCircle, ChevronDown } from "lucide-react";
import heroImg from "@/assets/hero-gymkhana.jpg";

const WHATSAPP_URL = "https://wa.me/51989680006?text=Hola%2C%20deseo%20informaci%C3%B3n.";

const Hero = () => (
  <section id="inicio" className="relative min-h-[90vh] flex items-center overflow-hidden">
    <img
      src={heroImg}
      alt="Evento de gymkhana con personas divirtiéndose"
      className="absolute inset-0 h-full w-full object-cover"
      width={1920}
      height={1080}
    />
    <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/40" />

    <div className="relative z-10 container-main w-full px-4 md:px-8 py-20">
      <div className="max-w-2xl space-y-6 animate-fade-in-up">
        <span className="inline-block rounded-full bg-highlight/20 px-4 py-1.5 text-sm font-semibold text-highlight">
          🎉 Eventos corporativos y familiares
        </span>
        <h1 className="text-4xl font-extrabold leading-tight text-primary-foreground md:text-6xl lg:text-7xl">
          Diversión que une,{" "}
          <span className="text-highlight">experiencias</span> que se recuerdan
        </h1>
        <p className="text-lg text-primary-foreground/80 md:text-xl max-w-xl">
          Organizamos gymkhanas únicas para empresas, colegios y familias.
          Juegos, risas y momentos inolvidables garantizados.
        </p>
        <div className="flex flex-wrap gap-4 pt-2">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-cta px-8 py-4 text-lg font-bold text-cta-foreground shadow-xl transition-transform hover:scale-105"
          >
            <MessageCircle size={22} />
            ¡Cotiza ahora!
          </a>
          <a
            href="#que-incluye"
            className="inline-flex items-center gap-2 rounded-xl border-2 border-primary-foreground/30 px-8 py-4 text-lg font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
          >
            Conoce más
          </a>
        </div>
      </div>
    </div>

    <a href="#que-incluye" className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-float">
      <ChevronDown size={36} className="text-primary-foreground/60" />
    </a>
  </section>
);

export default Hero;
