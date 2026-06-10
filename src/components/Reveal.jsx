import { motion } from "framer-motion";

// Easing suave estilo editorial (similar a Squarespace).
const EASE = [0.22, 1, 0.36, 1];

/**
 * Envuelve cualquier contenido y lo revela con un fade + slide al entrar
 * en el viewport. La animación ocurre una sola vez.
 *
 *  - as:     etiqueta a renderizar ("div", "section", "h2"...)
 *  - delay:  retraso en segundos (útil para escalonar varios elementos)
 *  - y:      desplazamiento vertical inicial en px
 *  - amount: cuánto del elemento debe verse para disparar (0-1)
 */
export default function Reveal({
  children,
  className,
  as = "div",
  delay = 0,
  y = 32,
  amount = 0.25,
  ...rest
}) {
  const MotionTag = motion[as] || motion.div;

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
