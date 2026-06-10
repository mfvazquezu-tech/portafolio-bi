// Contenedor responsivo 16:9 para incrustar un reporte de Power BI.
export default function PowerBIEmbed({ embedUrl, titulo }) {
  if (!embedUrl) {
    return (
      <div className="flex aspect-video w-full items-center justify-center rounded-2xl border border-dashed border-line bg-sand text-muted">
        <p className="px-6 text-center">
          Aún no has agregado la URL de este dashboard.
          <br />
          Pégala en{" "}
          <code className="rounded bg-taupe px-1.5 py-0.5 text-espresso">
            src/data/dashboards.js
          </code>
          .
        </p>
      </div>
    );
  }

  return (
    <div
      className="relative h-0 w-full overflow-hidden rounded-2xl bg-espresso shadow-[var(--shadow-card)]"
      style={{ paddingTop: "56.25%" }}
    >
      <iframe
        title={titulo || "Dashboard de Power BI"}
        src={embedUrl}
        className="absolute left-0 top-0 h-full w-full border-0"
        allowFullScreen
        loading="lazy"
      />
    </div>
  );
}
