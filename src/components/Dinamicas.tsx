import { Sparkles, Flame, Flag, Target, Zap, HeartHandshake } from "lucide-react";

const dinamicas = [
  { icon: Sparkles, title: "Dinámicas de integración", desc: "Rompe el hielo con actividades diseñadas para conectar" },
  { icon: Flame, title: "Retos de fuego", desc: "Pruebas de velocidad y resistencia para los más competitivos" },
  { icon: Flag, title: "Rally de equipos", desc: "Recorrido con estaciones y puntos por superar retos" },
  { icon: Target, title: "Puntería extrema", desc: "Tiro al blanco, lanzamiento de aros y más" },
  { icon: Zap, title: "Minuto para ganar", desc: "Retos rápidos, intensos y super divertidos" },
  { icon: HeartHandshake, title: "Cooperación ciega", desc: "Juegos de confianza con los ojos vendados" },
];

const Dinamicas = () => (
  <section className="section-padding bg-primary">
    <div className="container-main">
      <div className="mb-12 text-center">
        <span className="text-sm font-semibold uppercase tracking-widest text-highlight">Extra</span>
        <h2 className="mt-2 text-3xl font-bold text-primary-foreground md:text-4xl">Dinámicas extra</h2>
        <p className="mx-auto mt-3 max-w-xl text-primary-foreground/70">
          Lleva tu evento al siguiente nivel con estas dinámicas adicionales.
        </p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {dinamicas.map((d) => (
          <div
            key={d.title}
            className="group flex items-start gap-4 rounded-xl border border-primary-foreground/10 bg-primary-foreground/5 p-6 backdrop-blur transition-all hover:bg-primary-foreground/10"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-highlight/20 text-highlight">
              <d.icon size={24} />
            </div>
            <div>
              <h3 className="font-bold text-primary-foreground">{d.title}</h3>
              <p className="mt-1 text-sm text-primary-foreground/60">{d.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Dinamicas;
