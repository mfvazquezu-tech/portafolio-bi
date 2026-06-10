import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import DashboardCard from "./DashboardCard";
import DashboardModal from "./DashboardModal";
import Reveal from "./Reveal";
import { dashboards, categorias } from "../data/dashboards";

export default function DashboardsSection() {
  const [filtro, setFiltro] = useState("Todos");
  const [seleccionado, setSeleccionado] = useState(null);

  const visibles =
    filtro === "Todos"
      ? dashboards
      : dashboards.filter((d) => d.categoria === filtro);

  return (
    <section id="dashboards" className="py-28">
      <div className="container-x">
        {/* Encabezado */}
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="kicker mb-3">Portafolio</p>
          <h2 className="text-5xl sm:text-6xl">Mis dashboards</h2>
          <p className="mt-4 text-muted">
            Una selección de los tableros que he construido para áreas como
            ventas, finanzas, recursos humanos y operaciones. Cada uno responde
            a una pregunta de negocio concreta. Filtra por categoría y haz clic
            para explorarlo.
          </p>
        </Reveal>

        {/* Filtros por categoría */}
        <Reveal delay={0.1} className="mt-12 flex flex-wrap justify-center gap-3">
          {categorias.map((cat) => {
            const activo = cat === filtro;
            return (
              <button
                key={cat}
                onClick={() => setFiltro(cat)}
                className={[
                  "rounded-full border px-5 py-2 text-sm font-medium transition-all",
                  activo
                    ? "border-espresso bg-espresso text-cream"
                    : "border-line bg-cream text-muted hover:border-mocha hover:text-espresso",
                ].join(" ")}
              >
                {cat}
              </button>
            );
          })}
        </Reveal>

        {/* Grilla (re-anima al cambiar de filtro) */}
        <motion.div
          layout
          className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibles.map((d, i) => (
              <DashboardCard
                key={d.id}
                dashboard={d}
                index={i}
                onSelect={setSeleccionado}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Modal con el dashboard embebido */}
      <DashboardModal
        dashboard={seleccionado}
        onClose={() => setSeleccionado(null)}
      />
    </section>
  );
}
