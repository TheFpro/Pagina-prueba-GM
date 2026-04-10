import { Check, MessageCircle, Star } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/51989680006?text=Hola%2C%20deseo%20informaci%C3%B3n.";

const packages = [
  {
    name: "Básico",
    price: "Desde S/ 800",
    desc: "Ideal para grupos pequeños",
    featured: false,
    features: [
      "Hasta 30 participantes",
      "5 juegos clásicos",
      "1 animador profesional",
      "Materiales incluidos",
      "1 hora de diversión",
    ],
  },
  {
    name: "Premium",
    price: "Desde S/ 1,500",
    desc: "El más popular para empresas",
    featured: true,
    features: [
      "Hasta 80 participantes",
      "10+ juegos y retos",
      "2 animadores + locutor",
      "Sonido y música en vivo",
      "Premios y trofeos",
      "Fotos del evento",
      "2 horas de diversión",
    ],
  },
  {
    name: "Full Day",
    price: "Desde S/ 2,500",
    desc: "La experiencia completa",
    featured: false,
    features: [
      "Participantes ilimitados",
      "15+ juegos y dinámicas",
      "3 animadores + locutor",
      "Sonido profesional",
      "Premios y medallas",
      "Video + fotos HD",
      "4 horas de diversión",
      "Personalización total",
    ],
  },
];

const Paquetes = () => (
  <section id="paquetes" className="section-padding bg-surface-gray">
    <div className="container-main">
      <div className="mb-12 text-center">
        <span className="text-sm font-semibold uppercase tracking-widest text-primary">Precios</span>
        <h2 className="mt-2 text-3xl font-bold text-foreground md:text-4xl">Nuestros paquetes</h2>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
          Elige el paquete que mejor se adapte a tu evento. Todos son personalizables.
        </p>
      </div>
      <div className="grid gap-8 md:grid-cols-3">
        {packages.map((pkg) => (
          <div
            key={pkg.name}
            className={`relative flex flex-col rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${
              pkg.featured
                ? "border-2 border-highlight bg-card shadow-xl ring-4 ring-highlight/20"
                : "bg-card shadow-md"
            }`}
          >
            {pkg.featured && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <span className="inline-flex items-center gap-1 rounded-full bg-highlight px-4 py-1.5 text-sm font-bold text-foreground shadow-md">
                  <Star size={14} /> Más popular
                </span>
              </div>
            )}
            <h3 className="text-xl font-bold text-foreground">{pkg.name}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{pkg.desc}</p>
            <div className="mt-4 mb-6">
              <span className="text-3xl font-extrabold text-primary">{pkg.price}</span>
            </div>
            <ul className="mb-8 flex-1 space-y-3">
              {pkg.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-foreground">
                  <Check size={18} className="mt-0.5 shrink-0 text-accent" />
                  {f}
                </li>
              ))}
            </ul>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-bold transition-transform hover:scale-105 ${
                pkg.featured
                  ? "bg-cta text-cta-foreground shadow-lg"
                  : "bg-primary text-primary-foreground"
              }`}
            >
              <MessageCircle size={18} />
              Cotizar ahora
            </a>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Paquetes;
