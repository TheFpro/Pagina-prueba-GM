import gameObstacles from "@/assets/game-obstacles-dark.jpg";
import gameWater from "@/assets/game-water-dark.jpg";
import gameTeam from "@/assets/game-team-dark.jpg";
import gameInflatable from "@/assets/game-inflatable.jpg";

const games = [
  { img: gameObstacles, title: "Carrera de\nObstáculos" },
  { img: gameWater, title: "Guerras\nde Agua" },
  { img: gameInflatable, title: "Juegos\nInflables" },
  { img: gameTeam, title: "Retos en\nEquipo" },
];

const Juegos = () => (
  <section id="juegos" className="section-padding bg-gm-darker">
    <div className="container-main">
      <div className="mb-16 text-center">
        <h2 className="heading-display text-4xl text-foreground md:text-6xl">
          JUEGOS <span className="text-gm-red">ÉPICOS</span>
        </h2>
        <div className="mx-auto mt-4 glow-line" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {games.map((g) => (
          <div
            key={g.title}
            className="group relative aspect-[4/3] overflow-hidden rounded-lg cursor-pointer"
          >
            <img
              src={g.img}
              alt={g.title}
              loading="lazy"
              width={960}
              height={720}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gm-darker via-gm-darker/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <div className="mb-2 h-1 w-6 rounded-full bg-gm-red transition-all duration-300 group-hover:w-12" />
              <h3 className="heading-display text-2xl leading-tight text-foreground whitespace-pre-line">
                {g.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Juegos;
