import { getAsset } from "@/lib/assets";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
// @ts-ignore
import "swiper/css/bundle";

const games = [
  { img: "game-obstacles-dark", title: "Canta y\nGana", description: "Se reproducen canciones y los equipos deben correr a agarrar un cono. Quien lo toma primero y canta correctamente, gana el punto." },
  { img: "manos", title: "Las\nManos", description: "Los participantes deben encontrar rápidamente la carta indicada por el animador. El que consiga más cartas suma puntos." },
  { img: "toto", title: "Mueve el\nToTo", description: "Con una caja de pelotas en la cadera, deben sacarlas sin usar las manos. Gana quien saque más o lo haga más rápido." },
  { img: "acabatelotodo", title: "Acabatelo\nTodo", description: "Los equipos pasan por una resbaladera y deben beber el contenido de vasos en una mesa. Gana el equipo que termine primero." },
  { img: "orugas", title: "Las\nOrugas", description: "Los equipos se mueven unidos con una faja simulando una oruga hasta llegar a la meta." },
  { img: "cono", title: "Atrapa el\nCono", description: "Dos participantes siguen indicaciones y al escuchar 'atrapa el cono', deben reaccionar rápido. El más veloz gana el punto." },
  { img: "estrella", title: "Estrella", description: "Los jugadores deben correr, pasar entre sus compañeros y recoger una bandera ubicada en el centro." },
  { img: "armalapalabra", title: "Arma la\nPalabra", description: "Cada equipo recibe letras y debe formar palabras que el animador indique." },
  { img: "drisas-2", title: "Drisas y\nBotellas", description: "Con cuerdas, los equipos deben trasladar botellas y colocarlas en orden sin que se caigan." },
  { img: "llover", title: "Parece que va\na llover", description: "Sentados en fila, pasan una esponja con agua hasta llenar un balde. Gana el equipo con más agua acumulada." },
  { img: "brincabrinca", title: "El Brinca\nBrinca", description: "Carrera en sacos: deben saltar hasta un punto y regresar. Gana el equipo más rápido." },
  { img: "comicon", title: "El Comic\nCon", description: "Cada equipo crea un superhéroe con materiales, incluyendo historia y poderes." },
  { img: "globos", title: "Guerra de\nGlobos", description: "Dinámica adicional de guerra de globos." },
  { img: "cuidadoquesecae", title: "Cuidado que\nse cae", description: "Dinámica adicional de cuidado que se cae." },
  { img: "soga", title: "La\nSoga", description: "Dinámica adicional : la soga." },
  { img: "mepierdo", title: "Me\nPierdo", description: "Dinámica adicional : me pierdo." },
  { img: "camareros", title: "Camareros", description: "Dinámica adicional : camareros." },
  { img: "atrapagalleta", title: "Atrapa la\nGalleta", description: "Dinámica adicional : atrapa la galleta." },
  { img: "avanza", title: "Avanza que\nno veo", description: "Dinámica adicional : avanza que no veo." },
  { img: "fototitulo", title: "Foto\nTítulo", description: "Dinámica adicional : foto título." },
  { img: "superman", title: "Superman", description: "Dinámica adicional : superman." },
  { img: "dinamicas", title: "Y más\ndinámicas\nadicionales", description: "Más dinámicas adicionales disponibles." },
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
      <Swiper
        modules={[Navigation]}
        slidesPerView={1}
        spaceBetween={16}
        navigation
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 4 },
        }}
        className="relative pb-8"
      >
        {games.map((g) => (
          <SwiperSlide key={g.title}>
            <div className="group relative aspect-[4/3] overflow-hidden rounded-lg cursor-pointer">
              <img
                src={getAsset(g.img)}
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
              <div className="absolute inset-0 flex items-center justify-center bg-black/80 p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <p className="text-center text-sm text-white">{g.description}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  </section>
);

export default Juegos;
