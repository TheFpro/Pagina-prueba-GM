import { Users, Trophy, Music, ShieldCheck, Megaphone, Camera } from "lucide-react";

const items = [
  { icon: Users, title: "Animadores profesionales", desc: "Equipo capacitado para todo tipo de público" },
  { icon: Trophy, title: "Materiales y premios", desc: "Todo incluido: conos, lazos, pistas y trofeos" },
  { icon: Music, title: "Sonido y música", desc: "Parlantes portátiles con playlist energizante" },
  { icon: ShieldCheck, title: "Seguro de evento", desc: "Cobertura completa para tu tranquilidad" },
  { icon: Megaphone, title: "Locución en vivo", desc: "Narración emocionante durante todas las pruebas" },
  { icon: Camera, title: "Fotos y video", desc: "Capturamos los mejores momentos del día" },
];

const QueIncluye = () => (
  <section id="que-incluye" className="section-padding bg-surface-light">
    <div className="container-main">
      <div className="mb-12 text-center">
        <span className="text-sm font-semibold uppercase tracking-widest text-accent">Servicios</span>
        <h2 className="mt-2 text-3xl font-bold text-foreground md:text-4xl">¿Qué incluye?</h2>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
          Todo lo que necesitas para un evento sin preocupaciones, listo para disfrutar.
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="group flex flex-col items-center rounded-2xl bg-card p-8 text-center shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <item.icon size={32} />
            </div>
            <h3 className="mb-2 text-lg font-bold text-foreground">{item.title}</h3>
            <p className="text-sm text-muted-foreground">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default QueIncluye;
