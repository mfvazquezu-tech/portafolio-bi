import Hero from "../components/Hero";
import DashboardsSection from "../components/DashboardsSection";
import ExperienciaSection from "../components/ExperienciaSection";
import Reveal from "../components/Reveal";
import { site } from "../data/site";

export default function Landing() {
  return (
    <>
      {/* ───────────── INICIO ───────────── */}
      <Hero />

      {/* ───────────── SERVICIOS ───────────── */}
      <section id="servicios" className="bg-sand/60 py-28">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="kicker mb-3">Lo que hago</p>
            <h2 className="text-5xl sm:text-6xl">
              Análisis con intención y estética
            </h2>
          </Reveal>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {[
              {
                t: "Diseño que comunica",
                d: "Cada tablero está pensado para que la información hable sola, con una estética cuidada y fácil de leer.",
              },
              {
                t: "Precisión en los números",
                d: "Fuentes depuradas, cálculos verificados y un modelado cuidado que garantiza resultados exactos.",
              },
              {
                t: "Historias con datos",
                d: "Cada visualización responde a una pregunta de negocio y guía hacia una decisión.",
              },
            ].map((c, i) => (
              <Reveal
                key={c.t}
                delay={i * 0.12}
                className="rounded-2xl border border-line bg-cream p-8 shadow-[var(--shadow-soft)]"
              >
                <span className="font-serif text-3xl text-champagne">
                  0{i + 1}
                </span>
                <h3 className="mt-3 text-2xl">{c.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{c.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── DASHBOARDS ───────────── */}
      <DashboardsSection />

      {/* ───────────── EXPERIENCIA ───────────── */}
      <ExperienciaSection />

      {/* ───────────── SOBRE MÍ ───────────── */}
      <section id="sobre-mi" className="py-28">
        <div className="container-x grid gap-14 md:grid-cols-[0.85fr_1.15fr]">
          {/* Columna visual */}
          <Reveal y={40}>
            <div className="overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-taupe to-sand p-2 shadow-[var(--shadow-card)]">
              {site.foto ? (
                <img
                  src={site.foto}
                  alt={site.nombre}
                  className="aspect-[4/5] w-full rounded-2xl object-cover object-top"
                />
              ) : (
                <div className="flex aspect-[4/5] w-full items-center justify-center rounded-2xl bg-espresso">
                  <span className="font-serif text-7xl font-semibold text-cream/90">
                    {site.iniciales}
                  </span>
                </div>
              )}
            </div>
          </Reveal>

          {/* Columna texto */}
          <Reveal delay={0.12}>
            <p className="kicker mb-3">Sobre mí</p>
            <h2 className="text-5xl sm:text-6xl">{site.nombre}</h2>
            <p className="mt-2 text-xl text-mocha">{site.titulo}</p>

            <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted">
              {site.bio.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="mt-12">
              <h3 className="text-2xl">Herramientas & habilidades</h3>
              <div className="mt-5 flex flex-wrap gap-3">
                {site.skills.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-line bg-white/60 px-4 py-2 text-sm font-medium text-espresso"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────────── CONTACTO ───────────── */}
      <section id="contacto" className="bg-sand/60 py-28">
        <div className="container-x max-w-3xl text-center">
          <Reveal>
            <p className="kicker mb-3">Contacto</p>
            <h2 className="text-5xl sm:text-6xl">Conversemos</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-muted">
              ¿Tienes un proyecto de datos en mente o buscas a alguien que dé
              vida a tu información? Me encantaría saber de ti.
            </p>
          </Reveal>

          <div className="mx-auto mt-12 max-w-md">
            <Reveal
              as="a"
              href={`mailto:${site.email}`}
              className="group block rounded-2xl border border-line bg-white/60 p-8 text-center transition-shadow hover:shadow-[var(--shadow-card)]"
            >
              <span className="text-sm font-semibold uppercase tracking-wider text-mocha">
                Email
              </span>
              <p className="mt-2 break-words font-serif text-2xl text-espresso group-hover:text-mocha">
                {site.email}
              </p>
              <span className="mt-3 inline-block text-sm text-muted">
                Escríbeme directamente →
              </span>
            </Reveal>
          </div>

          <Reveal
            delay={0.1}
            className="mt-10 rounded-3xl bg-espresso px-8 py-12 text-cream"
          >
            <h3 className="text-3xl text-cream">¿Prefieres mi CV?</h3>
            <p className="mx-auto mt-3 max-w-md text-cream/75">
              Descarga mi currículum para conocer mi experiencia y proyectos a
              detalle.
            </p>
            <a
              href={site.cvUrl}
              download
              className="mt-6 inline-block rounded-full bg-champagne px-8 py-3 text-sm font-semibold text-espresso transition-colors hover:bg-cream"
            >
              Descargar CV ↓
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
