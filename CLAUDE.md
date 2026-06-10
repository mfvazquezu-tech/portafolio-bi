# CLAUDE.md

Guía del proyecto para Claude Code (y para cualquier persona) — explica qué es este
sitio, cómo está organizado y cómo trabajar en él.

## Qué es

Portafolio web profesional para mostrar **dashboards de Power BI embebidos**. Pensado para
una analista de datos. Estética elegante en **tonos café neutros** (marfil, taupe, moca,
espresso, champán). Corre en **localhost** (aún sin dominio).

Es una **landing de página única (single-page) con scroll continuo**: todas las secciones
viven en la misma página y la navegación hace *scroll suave* a cada ancla. Los dashboards
se abren en un **modal** sin salir de la página. Tiene **transiciones tipo Squarespace**
(fade + slide al hacer scroll, parallax sutil en el hero) hechas con Framer Motion.

Los dashboards se incrustan vía `<iframe>` usando la opción de Power BI
**"Publicar en la web (público)"**.

## Stack

- **React 19** + **Vite 8** (bundler / dev server)
- **Tailwind CSS v4** (plugin `@tailwindcss/vite`, sin archivo `tailwind.config`)
- **Framer Motion** (animaciones de scroll, parallax y modal)
- Fuentes: **Cormorant Garamond** (serif, títulos) + **Inter** (sans, cuerpo) — cargadas
  desde Google Fonts en `index.html`.

> Nota: ya **no** se usa react-router. El sitio es una sola página con anclas (`#seccion`).

Requiere **Node.js** (instalado vía `winget install OpenJS.NodeJS.LTS`).

## Comandos

```powershell
npm install      # instalar dependencias (solo la primera vez)
npm run dev      # servidor de desarrollo -> http://localhost:5173
npm run build    # build de producción a /dist
npm run preview  # previsualizar el build de producción
npm run lint     # ESLint
```

> Nota Windows: si `node`/`npm` no se reconocen en una terminal nueva, refresca el PATH:
> `$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")`

## Estructura

```
portafolio-bi/
├─ index.html                  # HTML raíz + fuentes de Google + <meta>
├─ vite.config.js              # plugins: react + tailwind
├─ src/
│  ├─ main.jsx                 # punto de entrada: monta <App/>
│  ├─ App.jsx                  # layout: Navbar + Landing + Footer
│  ├─ index.css                # ⭐ sistema de diseño: paleta + tipografía (@theme)
│  ├─ data/
│  │  ├─ dashboards.js         # ⭐ LISTA de dashboards (editar para agregar/quitar)
│  │  └─ site.js               # ⭐ datos personales (nombre, bio, contacto, skills)
│  ├─ pages/
│  │  └─ Landing.jsx           # la página única: compone TODAS las secciones
│  └─ components/
│     ├─ Navbar.jsx            # navegación fija + scroll suave + scrollspy + menú móvil
│     ├─ Footer.jsx            # pie de página
│     ├─ Hero.jsx              # sección "#inicio" con parallax y entrada escalonada
│     ├─ DashboardsSection.jsx # sección "#dashboards": filtro + grid + modal
│     ├─ DashboardCard.jsx     # tarjeta de la galería (abre el modal; portada fallback)
│     ├─ DashboardModal.jsx    # modal animado con el iframe de Power BI
│     ├─ PowerBIEmbed.jsx      # iframe responsivo 16:9 de Power BI
│     └─ Reveal.jsx            # ⭐ wrapper de animación scroll-reveal (fade + slide)
└─ public/                     # archivos estáticos (imágenes, CV.pdf)
```

## Secciones (anclas de la landing)

Todo vive en `pages/Landing.jsx`. La navbar hace scroll suave a estos `id`:

| Ancla          | Sección    | Contenido                                  |
|----------------|------------|--------------------------------------------|
| `#inicio`      | Hero       | Titular, tagline, CTA, parallax            |
| `#servicios`   | Servicios  | 3 tarjetas de "lo que hago"                |
| `#dashboards`  | Dashboards | Filtro por categoría + grid + modal        |
| `#sobre-mi`    | Sobre mí   | Biografía y habilidades                    |
| `#contacto`    | Contacto   | Email, LinkedIn y descarga de CV           |

## Animaciones (estilo Squarespace)

- **`Reveal.jsx`** es el componente clave: envuelve cualquier bloque para que aparezca con
  fade + slide al entrar en pantalla (una sola vez). Props: `as`, `delay`, `y`, `amount`.
  Para escalonar varios elementos, se les pasa `delay` incremental (ej. `delay={i * 0.12}`).
- El **Hero** usa `useScroll` + `useTransform` de Framer Motion para el parallax y un
  contenedor con `staggerChildren` para la entrada escalonada al cargar.
- El **modal** usa `AnimatePresence` para animar entrada y salida.
- Se respeta `prefers-reduced-motion` (ver `index.css`): si el usuario pidió menos
  movimiento, se desactivan animaciones y el scroll suave.

## Tareas comunes

### Agregar / editar un dashboard
Editar **solo** `src/data/dashboards.js`. Añadir un objeto al array `dashboards`:

```js
{
  id: "mi-dashboard",          // único
  titulo: "Mi Dashboard",
  categoria: "Ventas",         // las categorías del filtro se calculan solas
  descripcion: "Descripción corta.",
  miniatura: "",               // "" = portada generada; o "/images/foto.png"
  destacado: true,             // (campo informativo; ya no hay sección de destacados)
  embedUrl: "https://app.powerbi.com/view?r=XXXX",  // URL de "Publicar en la web"
}
```
El filtro de categorías (`categorias`) y los helpers (`getDashboardById`,
`getDestacados`) se derivan automáticamente del array — no hay que tocarlos.

### Cambiar datos personales (nombre, bio, contacto)
Editar `src/data/site.js`. Placeholders a reemplazar: `nombre`, `iniciales`, `titulo`,
`ubicacion`, `email`, `linkedin`, `cvUrl`, `bio`, `skills`.

### Cambiar colores o tipografía
Editar el bloque `@theme` en `src/index.css`. Los colores son variables CSS
(`--color-mocha`, `--color-espresso`, etc.) y Tailwind las expone como clases
(`bg-mocha`, `text-espresso`, `border-line`...). Cambiar un hex ahí lo actualiza en todo
el sitio.

### Agregar / cambiar una sección
Editar `pages/Landing.jsx`: cada sección es un `<section id="...">`. Para añadir una al
menú, agregar el `id` al array `enlaces` y a la lista `ids` del scrollspy en `Navbar.jsx`.

### Agregar imágenes / CV
Colocar archivos en `public/`. Se referencian con ruta absoluta desde la raíz: una imagen
en `public/images/foto.png` se usa como `/images/foto.png`; el CV en `public/CV.pdf` se
enlaza como `/CV.pdf`. (Para la foto de perfil, ver el comentario en la sección `#sobre-mi`
de `Landing.jsx`.)

## Convenciones

- Código y textos de UI en **español**.
- Estilos con **clases de Tailwind**; colores SIEMPRE vía los tokens del tema
  (`bg-espresso`, no hex sueltos).
- Animaciones con **Framer Motion**; preferir el wrapper `Reveal` para revelados de scroll.
- Navegación entre secciones con **anclas** (`href="#seccion"`), no con router.
- Componentes funcionales de React, uno por archivo, export `default`.
- El contenido (dashboards y datos personales) vive en `src/data/` — separado de los
  componentes para que sea fácil de editar sin tocar código.

## Notas importantes

- ⚠️ **"Publicar en la web (público)" de Power BI hace los datos visibles para
  cualquiera** con el enlace. No usar con datos confidenciales.
- Los `embedUrl` actuales apuntan a un reporte de **demo** de Power BI; hay que
  reemplazarlos por los reales.
- La navbar es **fija y transparente** sobre el hero; al hacer scroll se vuelve sólida.
  El `scroll-padding-top` en `index.css` compensa su altura al saltar a una ancla.
