import { Users, Mic, Music, Camera, ShieldCheck, Shirt, Trophy } from "lucide-react";

const services = [
  { icon: Users, title: "Animadores " },
  { icon: Mic, title: "Locución en vivo" },
  { icon: Music, title: "Sonido y música" },
  { icon: Camera, title: "Fotos y video" },
  { icon: ShieldCheck, title: "Seguro de evento" },
  { icon: Shirt, title: "Chalecos por equipo" },
  { icon: Trophy, title: "Premios y trofeos" },
];

const Servicios = () => (
  <section id="servicios" className="section-padding bg-background relative">
    <div className="container-main">
      <div className="mb-16 text-center">
        <h2 className="heading-display text-4xl text-foreground md:text-6xl">
          ¿QUÉ <span className="text-gm-red">INCLUYE</span>?
        </h2>
        <div className="mx-auto mt-4 glow-line" />
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Todo lo que necesitas para un evento inolvidable, sin preocupaciones. No solo vamos a los lugares, ellos también pueden venir a nuestro local.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s) => (
          <div
            key={s.title}
            className="group flex items-center gap-4 rounded-lg border border-border bg-secondary/50 p-5 transition-all duration-300 hover:border-gm-red/50 hover:bg-secondary"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gm-red/10 text-gm-red transition-colors group-hover:bg-gm-red group-hover:text-foreground">
              <s.icon size={24} />
            </div>
            <span className="font-semibold text-foreground">{s.title}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Servicios;
