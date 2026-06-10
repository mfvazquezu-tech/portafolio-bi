import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PowerBIEmbed from "./PowerBIEmbed";

const EASE = [0.22, 1, 0.36, 1];

// Modal que muestra un dashboard embebido sin salir de la landing.
export default function DashboardModal({ dashboard, onClose }) {
  // Cerrar con ESC + bloquear el scroll del fondo mientras está abierto.
  useEffect(() => {
    if (!dashboard) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [dashboard, onClose]);

  return (
    <AnimatePresence>
      {dashboard && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Fondo oscurecido */}
          <motion.button
            aria-label="Cerrar"
            onClick={onClose}
            className="absolute inset-0 cursor-default bg-coffee/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Panel */}
          <motion.div
            role="dialog"
            aria-modal="true"
            className="relative z-10 max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-3xl bg-cream p-5 shadow-2xl sm:p-8"
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.97 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <span className="rounded-full bg-taupe px-3 py-1 text-xs font-semibold uppercase tracking-wider text-mocha">
                  {dashboard.categoria}
                </span>
                <h3 className="mt-3 text-3xl">{dashboard.titulo}</h3>
                <p className="mt-1 max-w-2xl text-sm text-muted">
                  {dashboard.descripcion}
                </p>
              </div>
              <button
                onClick={onClose}
                className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-taupe text-xl text-espresso transition-colors hover:bg-mocha hover:text-cream"
                aria-label="Cerrar"
              >
                ✕
              </button>
            </div>

            <PowerBIEmbed
              embedUrl={dashboard.embedUrl}
              titulo={dashboard.titulo}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
