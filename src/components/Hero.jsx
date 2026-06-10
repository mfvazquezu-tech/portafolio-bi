import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { site } from "../data/site";
import ProfileCard from "./ProfileCard";

const EASE = [0.22, 1, 0.36, 1];

// Variantes para escalonar la entrada de los elementos del hero al cargar.
const contenedor = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Parallax sutil: el contenido y los fondos se mueven a distinta velocidad.
  const yContenido = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const yBlobLento = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const yBlobRapido = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const opacidad = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="inicio"
      ref={ref}
      className="relative flex min-h-[92vh] items-center overflow-hidden"
    >
      {/* Fondo decorativo cálido con parallax */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          style={{ y: yBlobLento }}
          className="absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-taupe/70 blur-3xl"
        />
        <motion.div
          style={{ y: yBlobRapido }}
          className="absolute -bottom-40 -left-24 h-[26rem] w-[26rem] rounded-full bg-sand blur-3xl"
        />
      </div>

      <motion.div
        style={{ y: yContenido, opacity: opacidad }}
        className="container-x grid w-full items-center gap-12 py-20 md:grid-cols-[1.1fr_0.9fr]"
        variants={contenedor}
        initial="hidden"
        animate="show"
      >
        {/* Texto */}
        <div>
          <motion.p variants={item} className="kicker mb-5">
            {site.titulo}
          </motion.p>
          <motion.h1
            variants={item}
            className="text-5xl leading-[1.05] sm:text-6xl md:text-7xl"
          >
            Datos que se <span className="italic text-mocha">leen</span> como
            una buena historia
          </motion.h1>
          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-lg text-muted"
          >
            {site.tagline}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#dashboards"
              className="rounded-full bg-espresso px-7 py-3 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-coffee"
            >
              Ver mis dashboards
            </a>
            <a
              href="#sobre-mi"
              className="rounded-full border border-mocha/40 px-7 py-3 text-sm font-semibold tracking-wide text-espresso transition-colors hover:border-mocha hover:bg-taupe/50"
            >
              Sobre mí
            </a>
          </motion.div>
        </div>

        {/* Tarjeta tipo dashboard */}
        <motion.div variants={item} className="relative">
          <ProfileCard />
        </motion.div>
      </motion.div>

      {/* Indicador de scroll */}
      <motion.div
        style={{ opacity: opacidad }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center text-xs uppercase tracking-[0.25em] text-mocha"
      >
        <span className="mb-2 block">Scroll</span>
        <motion.span
          className="mx-auto block h-8 w-px bg-mocha/50"
          animate={{ scaleY: [0.3, 1, 0.3] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          style={{ originY: 0 }}
        />
      </motion.div>
    </section>
  );
}
