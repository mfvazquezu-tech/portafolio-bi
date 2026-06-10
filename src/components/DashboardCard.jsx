import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

// Portada generada cuando no hay miniatura: degradado café + inicial.
function PortadaFallback({ titulo }) {
  const inicial = (titulo || "?").trim().charAt(0).toUpperCase();
  return (
    <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-espresso via-mocha to-champagne">
      <span className="font-serif text-6xl font-semibold text-cream/90">
        {inicial}
      </span>
      <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.18),transparent_55%)]" />
    </div>
  );
}

export default function DashboardCard({ dashboard, onSelect, index = 0 }) {
  const { titulo, categoria, descripcion, miniatura } = dashboard;

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(dashboard)}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.12, ease: EASE }}
      whileHover={{ y: -8 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white/60 text-left shadow-[var(--shadow-soft)] transition-shadow duration-300 hover:shadow-[var(--shadow-card)]"
    >
      {/* Portada 16:9 */}
      <div className="relative aspect-video w-full overflow-hidden">
        {miniatura ? (
          <img
            src={miniatura}
            alt={titulo}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <PortadaFallback titulo={titulo} />
        )}
        <span className="absolute left-3 top-3 rounded-full bg-cream/90 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-mocha backdrop-blur">
          {categoria}
        </span>
      </div>

      {/* Cuerpo */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-2xl font-semibold text-espresso transition-colors group-hover:text-mocha">
          {titulo}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
          {descripcion}
        </p>
        <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-mocha">
          Ver dashboard
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </span>
      </div>
    </motion.button>
  );
}
