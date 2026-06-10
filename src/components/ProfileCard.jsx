import { useState } from "react";
import { motion } from "framer-motion";
import { site } from "../data/site";

const EASE = [0.22, 1, 0.36, 1];

// Colores de los segmentos de la dona (en orden), desde la paleta café.
const COLORES_DONA = ["var(--color-mocha)", "var(--color-champagne)", "var(--color-espresso)"];

// Avatar con respaldo a iniciales si la foto no carga.
function Avatar() {
  const [error, setError] = useState(false);
  if (site.foto && !error) {
    return (
      <img
        src={site.foto}
        alt={site.nombre}
        onError={() => setError(true)}
        className="h-16 w-16 flex-shrink-0 rounded-2xl object-cover object-top ring-2 ring-cream"
      />
    );
  }
  return (
    <span className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-2xl bg-espresso font-serif text-2xl font-semibold text-cream">
      {site.iniciales}
    </span>
  );
}

// Columna izquierda: dos tarjetas KPI apiladas (años de experiencia, dashboards…).
function StatsColumna() {
  return (
    <div className="flex flex-col gap-3">
      {site.stats.map((s, i) => (
        <motion.div
          key={s.label}
          className="flex flex-1 flex-col items-center justify-center rounded-xl border border-line bg-cream/70 px-3 py-3 text-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 + i * 0.1, ease: EASE }}
        >
          <p className="font-serif text-3xl font-semibold leading-none text-espresso">
            {s.valor}
          </p>
          <p className="mt-1 text-[0.62rem] uppercase leading-tight tracking-wider text-muted">
            {s.label}
          </p>
        </motion.div>
      ))}
    </div>
  );
}

// Columna derecha: dona de reparto del trabajo, generada con conic-gradient.
function DonaEnfoque() {
  const total = site.enfoque.reduce((s, e) => s + e.valor, 0) || 1;

  let acumulado = 0;
  const tramos = site.enfoque.map((e, i) => {
    const inicio = (acumulado / total) * 360;
    acumulado += e.valor;
    const fin = (acumulado / total) * 360;
    return `${COLORES_DONA[i % COLORES_DONA.length]} ${inicio}deg ${fin}deg`;
  });
  const gradiente = `conic-gradient(${tramos.join(", ")})`;

  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-line bg-cream/70 px-3 py-4">
      <p className="text-center text-[0.6rem] uppercase tracking-wider text-muted">
        Enfoque del trabajo
      </p>
      <motion.div
        className="relative h-[4.5rem] w-[4.5rem] flex-shrink-0 rounded-full"
        style={{ background: gradiente }}
        initial={{ opacity: 0, scale: 0.6, rotate: -90 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.9, delay: 0.4, ease: EASE }}
      >
        <div className="absolute inset-[24%] rounded-full bg-white" />
      </motion.div>
      <ul className="space-y-1">
        {site.enfoque.map((e, i) => (
          <li key={e.label} className="flex items-center gap-2 text-[0.7rem]">
            <span
              className="h-2 w-2 flex-shrink-0 rounded-full"
              style={{ background: COLORES_DONA[i % COLORES_DONA.length] }}
            />
            <span className="text-espresso">{e.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Barras verticales de nivel por habilidad (solo etiquetas, sin %).
function BarrasSkills() {
  return (
    <div className="rounded-xl border border-line bg-cream/70 px-4 py-3">
      <p className="text-[0.65rem] uppercase tracking-wider text-muted">
        Top skills
      </p>
      <div className="mt-3 flex items-end justify-between gap-2">
        {site.skillsTop.map((s, i) => (
          <div key={s.nombre} className="flex flex-1 flex-col items-center">
            {/* Zona de la barra (altura fija); la barra crece según el nivel */}
            <div className="flex h-20 w-full items-end justify-center">
              <motion.div
                className="w-3/5 rounded-t-sm bg-gradient-to-t from-mocha to-champagne"
                initial={{ height: 0 }}
                animate={{ height: `${s.nivel}%` }}
                transition={{ duration: 0.9, delay: 0.5 + i * 0.1, ease: EASE }}
              />
            </div>
            <span className="mt-1.5 text-center text-[0.6rem] font-medium leading-tight text-espresso">
              {s.nombre}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Tarjeta con estética de panel de dashboard (no tarjeta de presentación).
export default function ProfileCard() {
  return (
    <div className="rotate-[-1.5deg] rounded-3xl border border-line bg-white/70 p-5 shadow-[var(--shadow-card)] backdrop-blur-sm">
      {/* Barra superior tipo "ventana de panel" */}
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-mocha/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-champagne/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
        </div>
        <span className="flex items-center gap-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-mocha">
          <motion.span
            className="h-1.5 w-1.5 rounded-full bg-green-600/70"
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          Panel · Perfil
        </span>
      </div>

      {/* Identidad */}
      <div className="flex items-center gap-4">
        <Avatar />
        <div className="min-w-0">
          <p className="truncate font-serif text-2xl font-semibold leading-tight text-espresso">
            {site.nombre}
          </p>
          <p className="truncate text-sm text-mocha">{site.titulo}</p>
        </div>
      </div>

      {/* Fila: KPIs apilados (izquierda) + dona (derecha) */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        <StatsColumna />
        <DonaEnfoque />
      </div>

      {/* Widget: barras de nivel por skill */}
      <div className="mt-3">
        <BarrasSkills />
      </div>

      {/* Métrica destacada */}
      <div className="mt-4 flex items-end gap-3 border-t border-line pt-4">
        <motion.p
          className="font-serif text-5xl font-semibold leading-none text-espresso"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
        >
          100%
        </motion.p>
        <p className="pb-1 text-sm leading-snug text-muted">
          enfocada al diseño
          <br />y la creación
        </p>
      </div>
    </div>
  );
}
