import { site } from "../data/site";

export default function Footer() {
  return (
    <footer className="mt-8 border-t border-line bg-sand">
      <div className="container-x flex flex-col items-center justify-between gap-6 py-10 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-serif text-xl font-semibold text-espresso">
            {site.nombre}
          </p>
          <p className="text-sm text-muted">{site.titulo}</p>
        </div>

        <div className="flex items-center gap-6 text-sm text-muted">
          <a href="#dashboards" className="transition-colors hover:text-espresso">
            Dashboards
          </a>
          <a href="#sobre-mi" className="transition-colors hover:text-espresso">
            Sobre mí
          </a>
          <a href="#experiencia" className="transition-colors hover:text-espresso">
            Experiencia
          </a>
          <a
            href={`mailto:${site.email}`}
            className="transition-colors hover:text-espresso"
          >
            Email
          </a>
        </div>
      </div>
      <div className="border-t border-line/60 py-4">
        <p className="container-x text-center text-xs text-muted">
          © {site.nombre} — Portafolio de análisis de datos. Hecho con dedicación.
        </p>
      </div>
    </footer>
  );
}
