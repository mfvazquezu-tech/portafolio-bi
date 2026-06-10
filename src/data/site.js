// ============================================================
//  Datos personales del sitio — edita estos valores con tu info.
//  (Los marcados como PLACEHOLDER están listos para reemplazar.)
// ============================================================

export const site = {
  nombre: "Fernanda Vázquez",                // nombre completo
  iniciales: "FV",                           // se usa como respaldo del avatar
  foto: "/images/perfil.jpg",                // foto de perfil
  titulo: "Analista de Datos & Power BI",    // subtítulo profesional
  tagline:
    "Transformo datos en historias visuales que impulsan decisiones de negocio.",
  ubicacion: "México",                       // PLACEHOLDER

  // Sobre mí
  bio: [
    "Soy analista de datos especializada en Business Intelligence y visualización. " +
      "Detrás de cada tablero hay un trabajo riguroso: fuentes depuradas, un modelo de " +
      "datos sólido y métricas validadas en DAX para que cada número sea confiable.",
    "Ese rigor analítico es la base de todo lo que construyo; sobre él sumo un cuidado " +
      "especial por el diseño para convertir datos complejos en dashboards claros, precisos " +
      "y accionables que ayudan a los equipos a tomar mejores decisiones.",
  ],

  // Herramientas / habilidades
  skills: [
    "Power BI",
    "DAX",
    "Power Query",
    "SQL",
    "Excel avanzado",
    "Python",
    "Modelado de datos",
    "Storytelling con datos",
  ],

  // ── Datos de la tarjeta-dashboard del inicio (ProfileCard) ──
  // Reparto del trabajo para la gráfica de dona. La suma ideal es 100.
  // Valores orientativos: ajústalos a tu realidad.
  enfoque: [
    { label: "Análisis", valor: 40 },
    { label: "Modelado", valor: 30 },
    { label: "Visualización", valor: 30 },
  ],

  // Habilidades destacadas con su nivel (0–100) para las barras de la tarjeta.
  // Valores orientativos: ajústalos a tu nivel real.
  skillsTop: [
    { nombre: "Power BI", nivel: 95 },
    { nombre: "DAX", nivel: 88 },
    { nombre: "SQL", nivel: 80 },
    { nombre: "Python", nivel: 72 },
  ],

  // Métricas destacadas (tarjetas KPI) de la tarjeta-dashboard del inicio.
  stats: [
    { valor: "+3", label: "Años de experiencia" },
    { valor: "+17", label: "Dashboards creados" },
  ],

  // ── Experiencia / casos de éxito ──
  // Cada empresa tiene sus dashboards. Las métricas son ILUSTRATIVAS y
  // editables: ajústalas a tus cifras reales cuando quieras.
  experiencia: [
    {
      empresa: "Galgo Marketing",
      rubro: "Marketing & activaciones",
      puesto: "Analista de Datos y Ventas",
      icono: "🍷",
      resumen:
        "Análisis de ventas y control de activaciones de campo para catas y degustaciones de vino.",
      dashboards: [
        {
          icono: "🧭",
          titulo: "Promotores y Rutas de Activación",
          descripcion:
            "Control de promotores, rutas de tiendas para catas y degustaciones, y pago a promotores.",
          metrica: "100% cobertura de tiendas",
        },
        {
          icono: "📈",
          titulo: "Análisis de Ventas",
          descripcion:
            "Seguimiento de ventas semanales, quincenales y mensuales con tendencias y comparativos.",
          metrica: "3 cortes de venta automatizados",
        },
        {
          icono: "🎟️",
          titulo: "Eventos y Accesos a Tienda",
          descripcion:
            "Automatización de accesos a tiendas y gestión de eventos, catas y degustaciones.",
          metrica: "Accesos automatizados",
        },
      ],
    },
    {
      empresa: "Devas Diseño de Paisaje",
      rubro: "Diseño de paisaje · Paisajismo",
      puesto: "Analista de Datos y Control Operativo",
      icono: "🌿",
      resumen:
        "Centralicé la operación, las finanzas y el catálogo del negocio en tableros claros y accionables.",
      dashboards: [
        {
          icono: "🗺️",
          titulo: "Rutas y Calendarización de Servicios",
          descripcion:
            "Planeación de rutas de jardinería y calendario de visitas para optimizar cobertura y cuadrillas.",
          metrica: "−30% tiempo de planeación",
        },
        {
          icono: "💰",
          titulo: "Finanzas, Presupuestos y Nómina",
          descripcion:
            "Control de presupuestos, pago a proveedores, facturación y nómina de los equipos de campo en un solo lugar.",
          metrica: "100% pagos a tiempo",
        },
        {
          icono: "🌿",
          titulo: "Catálogo de Especies por Temporada",
          descripcion:
            "Inventario de especies clasificadas por temporada para recomendar y planear plantaciones.",
          metrica: "+200 especies organizadas",
        },
        {
          icono: "📊",
          titulo: "Resultados de Servicios y Proyectos",
          descripcion:
            "Tablas dinámicas con resultados de los servicios de jardinería y avance de proyectos de diseño.",
          metrica: "Decisiones en tiempo real",
        },
      ],
    },
  ],

  // Contacto (reemplaza con tus datos reales)
  email: "mfvazquezu@gmail.com",             // correo de contacto
  linkedin: "https://www.linkedin.com/in/tu-perfil", // PLACEHOLDER
  cvUrl: "/CV.pdf",                          // coloca tu CV en /public/CV.pdf
};
