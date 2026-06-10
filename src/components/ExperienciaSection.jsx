import Reveal from "./Reveal";
import { site } from "../data/site";

// Tarjeta de un dashboard (caso de éxito): icono, título, descripción y métrica.
function DashboardCaso({ d, delay }) {
  return (
    <Reveal
      delay={delay}
      className="group flex h-full flex-col rounded-2xl border border-line bg-cream p-6 shadow-[var(--shadow-soft)] transition-shadow duration-300 hover:shadow-[var(--shadow-card)]"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-taupe text-xl">
        {d.icono}
      </span>
      <h4 className="mt-4 font-serif text-xl font-semibold text-espresso">
        {d.titulo}
      </h4>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
        {d.descripcion}
      </p>
      {/* Chip de métrica */}
      <span className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full border border-champagne/40 bg-champagne/10 px-3 py-1.5 text-xs font-semibold text-mocha">
        <span className="h-1.5 w-1.5 rounded-full bg-champagne" />
        {d.metrica}
      </span>
    </Reveal>
  );
}

export default function ExperienciaSection() {
  return (
    <section id="experiencia" className="bg-sand/60 py-28">
      <div className="container-x">
        {/* Encabezado */}
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="kicker mb-3">Trayectoria</p>
          <h2 className="text-5xl sm:text-6xl">Experiencia &amp; casos de éxito</h2>
          <p className="mt-4 text-muted">
            Un vistazo a mi trayectoria y a los tableros con los que ayudé a
            cada negocio a trabajar mejor con sus datos.
          </p>
        </Reveal>

        {/* Empresas */}
        <div className="mt-20 space-y-20">
          {site.experiencia.map((emp) => (
            <div key={emp.empresa}>
              {/* Cabecera de empresa */}
              <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <span className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-2xl bg-espresso text-3xl">
                  {emp.icono}
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="text-3xl sm:text-4xl">{emp.empresa}</h3>
                    <span className="rounded-full bg-taupe px-3 py-1 text-xs font-semibold uppercase tracking-wider text-mocha">
                      {emp.puesto}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-mocha">{emp.rubro}</p>
                  <p className="mt-2 max-w-2xl text-muted">{emp.resumen}</p>
                </div>
              </Reveal>

              {/* Tarjetas de dashboards */}
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                {emp.dashboards.map((d, i) => (
                  <DashboardCaso key={d.titulo} d={d} delay={(i % 2) * 0.1} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
