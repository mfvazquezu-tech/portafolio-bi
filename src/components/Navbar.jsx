import { useState, useEffect } from "react";
import { site } from "../data/site";

const enlaces = [
  { id: "inicio", label: "Inicio" },
  { id: "dashboards", label: "Dashboards" },
  { id: "experiencia", label: "Experiencia" },
  { id: "sobre-mi", label: "Sobre mí" },
  { id: "contacto", label: "Contacto" },
];

export default function Navbar() {
  const [abierto, setAbierto] = useState(false);
  const [activo, setActivo] = useState("inicio");
  const [scrolled, setScrolled] = useState(false);

  // Sombra/fondo más sólido al hacer scroll.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scrollspy: resalta el enlace de la sección visible.
  useEffect(() => {
    const ids = ["inicio", "servicios", "dashboards", "experiencia", "sobre-mi", "contacto"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // "servicios" pertenece visualmente a la pestaña "inicio".
            const id = entry.target.id === "servicios" ? "inicio" : entry.target.id;
            setActivo(id);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-line/70 bg-cream/85 backdrop-blur-md"
          : "bg-transparent",
      ].join(" ")}
    >
      <nav className="container-x flex h-20 items-center justify-between">
        {/* Logo */}
        <a
          href="#inicio"
          className="flex items-center gap-3"
          onClick={() => setAbierto(false)}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-espresso font-serif text-lg font-semibold text-cream">
            {site.iniciales}
          </span>
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="font-serif text-lg font-semibold text-espresso">
              {site.nombre}
            </span>
            <span className="text-xs uppercase tracking-[0.18em] text-mocha">
              Power BI · Analytics
            </span>
          </span>
        </a>

        {/* Enlaces escritorio */}
        <ul className="hidden items-center gap-8 md:flex">
          {enlaces.map((e) => (
            <li key={e.id}>
              <a
                href={`#${e.id}`}
                className={[
                  "relative py-1 text-sm font-medium tracking-wide transition-colors",
                  activo === e.id
                    ? "text-espresso"
                    : "text-muted hover:text-espresso",
                ].join(" ")}
              >
                {e.label}
                {activo === e.id && (
                  <span className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-mocha" />
                )}
              </a>
            </li>
          ))}
        </ul>

        {/* Botón móvil */}
        <button
          className="flex h-10 w-10 items-center justify-center rounded-lg text-espresso md:hidden"
          onClick={() => setAbierto((v) => !v)}
          aria-label="Menú"
        >
          <span className="text-2xl">{abierto ? "✕" : "☰"}</span>
        </button>
      </nav>

      {/* Menú móvil desplegable */}
      {abierto && (
        <ul className="container-x flex flex-col gap-2 border-t border-line bg-cream/95 py-4 backdrop-blur-md md:hidden">
          {enlaces.map((e) => (
            <li key={e.id}>
              <a
                href={`#${e.id}`}
                onClick={() => setAbierto(false)}
                className={[
                  "block rounded-lg px-3 py-2 text-sm font-medium",
                  activo === e.id
                    ? "bg-taupe text-espresso"
                    : "text-muted hover:bg-sand",
                ].join(" ")}
              >
                {e.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
