import { MessageCircle, CalendarCheck, PartyPopper } from "lucide-react";

const steps = [
  { icon: MessageCircle, num: "01", title: "Contáctanos", desc: "Escríbenos por WhatsApp o formulario con los detalles de tu evento." },
  { icon: CalendarCheck, num: "02", title: "Planificamos juntos", desc: "Diseñamos la gymkhana ideal según tu grupo, lugar y objetivos." },
  { icon: PartyPopper, num: "03", title: "¡A jugar!", desc: "Llegamos, montamos todo y nos encargamos de que la pasen increíble." },
];

const ComoFunciona = () => (
  <section className="section-padding bg-surface-gray">
    <div className="container-main">
      <div className="mb-12 text-center">
        <span className="text-sm font-semibold uppercase tracking-widest text-primary">Proceso</span>
        <h2 className="mt-2 text-3xl font-bold text-foreground md:text-4xl">¿Cómo funciona?</h2>
      </div>
      <div className="grid gap-8 md:grid-cols-3">
        {steps.map((step, i) => (
          <div key={step.num} className="relative flex flex-col items-center text-center">
            {i < steps.length - 1 && (
              <div className="absolute right-0 top-10 hidden h-0.5 w-full translate-x-1/2 bg-gradient-to-r from-primary/30 to-transparent md:block" />
            )}
            <div className="relative mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg">
              <step.icon size={32} />
              <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-highlight text-sm font-bold text-foreground shadow">
                {step.num}
              </span>
            </div>
            <h3 className="mb-2 text-xl font-bold text-foreground">{step.title}</h3>
            <p className="max-w-xs text-sm text-muted-foreground">{step.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ComoFunciona;
