import gameSack from "@/assets/game-sack-race.jpg";
import gameTug from "@/assets/game-tug-war.jpg";
import gameRelay from "@/assets/game-relay.jpg";
import gameObstacles from "@/assets/game-obstacles.jpg";
import gameTrivia from "@/assets/game-trivia.jpg";
import gameWater from "@/assets/game-water.jpg";

const games = [
  { img: gameSack, title: "Carrera de sacos", tag: "Clásico" },
  { img: gameTug, title: "Jala la soga", tag: "Equipo" },
  { img: gameRelay, title: "Carreras de postas", tag: "Velocidad" },
  { img: gameObstacles, title: "Circuito de obstáculos", tag: "Aventura" },
  { img: gameTrivia, title: "Trivia y retos", tag: "Mental" },
  { img: gameWater, title: "Globos de agua", tag: "Diversión" },
];

const Juegos = () => (
  <section id="juegos" className="section-padding bg-surface-light">
    <div className="container-main">
      <div className="mb-12 text-center">
        <span className="text-sm font-semibold uppercase tracking-widest text-accent">Favoritos</span>
        <h2 className="mt-2 text-3xl font-bold text-foreground md:text-4xl">Juegos más pedidos</h2>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
          Nuestros juegos estrella que nunca fallan. ¡Diversión garantizada para todos!
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {games.map((g) => (
          <div
            key={g.title}
            className="group relative overflow-hidden rounded-2xl bg-card shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={g.img}
                alt={g.title}
                loading="lazy"
                width={640}
                height={512}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <span className="mb-2 inline-block rounded-full bg-highlight/90 px-3 py-1 text-xs font-bold text-foreground">
                {g.tag}
              </span>
              <h3 className="text-xl font-bold text-card">{g.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Juegos;
