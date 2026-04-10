import { MessageCircle, Phone } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/51989680006?text=Hola%2C%20deseo%20informaci%C3%B3n.";

const FinalCTA = () => (
  <section id="contacto" className="relative overflow-hidden bg-primary section-padding">
    <div className="absolute inset-0 opacity-10">
      <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-highlight" />
      <div className="absolute -left-10 bottom-0 h-60 w-60 rounded-full bg-secondary" />
    </div>
    <div className="container-main relative z-10 text-center">
      <span className="inline-block rounded-full bg-highlight/20 px-4 py-1.5 text-sm font-semibold text-highlight">
        ¿Listo para la diversión?
      </span>
      <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-extrabold text-primary-foreground md:text-5xl">
        Haz de tu próximo evento algo{" "}
        <span className="text-highlight">inolvidable</span>
      </h2>
      <p className="mx-auto mt-4 max-w-lg text-lg text-primary-foreground/70">
        Escríbenos hoy y recibe una cotización personalizada sin compromiso.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-cta px-10 py-4 text-lg font-bold text-cta-foreground shadow-xl transition-transform hover:scale-105"
        >
          <MessageCircle size={22} />
          Cotiza por WhatsApp
        </a>
        <a
          href="tel:+51989680006"
          className="inline-flex items-center gap-2 rounded-xl border-2 border-primary-foreground/30 px-8 py-4 text-lg font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
        >
          <Phone size={20} />
          Llámanos
        </a>
      </div>
    </div>
  </section>
);

export default FinalCTA;
