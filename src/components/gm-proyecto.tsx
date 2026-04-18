import { Truck, Wrench, Gamepad2, Trophy } from "lucide-react";

const steps = [
  { icon: Truck, num: "01", title: "Vienes o Llegamos", desc: "Nos dirigimos al lugar de tu evento" },
  { icon: Wrench, num: "02", title: "Armamos", desc: "Montamos toda la estructura de juegos" },
  { icon: Gamepad2, num: "03", title: "Jugamos", desc: "Competencia de gymkhana guiada" },
  { icon: Trophy, num: "04", title: "Premiamos", desc: "Premiamos a los ganadores del evento" },
];

const ComoFunciona = () => (
  <section className="section-padding bg-background relative overflow-hidden">
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gm-red/5 blur-3xl" />
    <div className="container-main relative z-10">
      <div className="mb-16 text-center">
        <h2 className="heading-display text-4xl text-foreground md:text-6xl">
          ¿CÓMO <span className="text-gm-red">FUNCIONA</span>?
        </h2>
        <div className="mx-auto mt-4 glow-line" />
      </div>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <div key={step.num} className="group relative text-center">
            {i < steps.length - 1 && (
              <div className="absolute top-12 right-0 hidden h-px w-full translate-x-1/2 bg-gradient-to-r from-gm-red/40 to-transparent lg:block" />
            )}
            <div className="relative mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-2xl bg-secondary border border-border transition-all duration-300 group-hover:border-gm-red group-hover:shadow-[0_0_30px_hsl(355_82%_50%/0.2)]">
              <step.icon size={36} className="text-muted-foreground transition-colors group-hover:text-gm-red" />
              <span className="absolute -top-3 -right-3 flex h-8 w-8 items-center justify-center rounded-full bg-gm-red text-xs font-bold text-foreground">
                {step.num}
              </span>
            </div>
            <h3 className="heading-display text-2xl text-foreground">{step.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{step.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ComoFunciona;
