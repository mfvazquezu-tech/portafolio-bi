// ============================================================
//  ⭐ TUS DASHBOARDS — edita SOLO este archivo para agregar,
//     quitar o modificar dashboards del portafolio.
//
//  Cómo obtener el embedUrl:
//   1. Abre tu reporte en Power BI Service (app.powerbi.com).
//   2. Archivo  ->  Insertar informe  ->  Publicar en la web (público).
//   3. Copia la URL que aparece dentro de  src="..."  del <iframe>.
//   4. Pégala abajo en  embedUrl.
//
//  ⚠️ "Publicar en la web (público)" hace los datos visibles para
//     CUALQUIERA con el enlace. No lo uses con datos confidenciales.
//
//  La miniatura es opcional: si la dejas vacía ("") se mostrará una
//  portada generada con la inicial y los colores del sitio.
// ============================================================

export const dashboards = [
  {
    id: "ventas-2024",
    titulo: "Análisis de Ventas 2024",
    categoria: "Ventas",
    descripcion:
      "Panorama de ingresos, márgenes y tendencia mensual con desglose por región y categoría de producto.",
    miniatura: "", // ej: "/images/ventas.png"
    destacado: true,
    // Reemplaza por tu URL real de "Publicar en la web":
    embedUrl:
      "https://playground.powerbi.com/sampleReportEmbed",
  },
  {
    id: "finanzas-kpis",
    titulo: "Tablero Financiero",
    categoria: "Finanzas",
    descripcion:
      "Indicadores de rentabilidad, flujo de caja y comparativo presupuesto vs. real a lo largo del año.",
    miniatura: "",
    destacado: true,
    embedUrl:
      "https://playground.powerbi.com/sampleReportEmbed",
  },
  {
    id: "rrhh-rotacion",
    titulo: "Recursos Humanos · Rotación",
    categoria: "Recursos Humanos",
    descripcion:
      "Métricas de plantilla, rotación, antigüedad y clima organizacional para la toma de decisiones de talento.",
    miniatura: "",
    destacado: true,
    embedUrl:
      "https://playground.powerbi.com/sampleReportEmbed",
  },
  {
    id: "marketing-campanas",
    titulo: "Rendimiento de Campañas",
    categoria: "Marketing",
    descripcion:
      "Embudo de conversión, costo por adquisición y retorno de inversión por canal de marketing.",
    miniatura: "",
    destacado: false,
    embedUrl:
      "https://playground.powerbi.com/sampleReportEmbed",
  },
  {
    id: "operaciones-inventario",
    titulo: "Operaciones · Inventario",
    categoria: "Operaciones",
    descripcion:
      "Niveles de inventario, rotación de stock y alertas de quiebre para optimizar la cadena de suministro.",
    miniatura: "",
    destacado: false,
    embedUrl:
      "https://playground.powerbi.com/sampleReportEmbed",
  },
];

// Lista única de categorías (se calcula automáticamente)
export const categorias = [
  "Todos",
  ...Array.from(new Set(dashboards.map((d) => d.categoria))),
];

// Helpers
export const getDashboardById = (id) =>
  dashboards.find((d) => d.id === id);

export const getDestacados = () =>
  dashboards.filter((d) => d.destacado);
