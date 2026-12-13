import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { Reveal } from "./Reveal";

function Counter({ to, prefix = "" }: { to: number; prefix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduceMotion = useReducedMotion();
  const value = useMotionValue(reduceMotion ? to : 0);
  const rounded = useTransform(value, (latest) => Math.round(latest).toString());

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      value.set(to);
      return;
    }
    const controls = animate(value, to, { duration: 1.8, ease: [0.22, 1, 0.36, 1] });
    return () => controls.stop();
  }, [inView, reduceMotion, to, value]);

  return (
    <span className="stat__value" ref={ref}>
      {prefix}
      <motion.span>{rounded}</motion.span>
    </span>
  );
}

export function About() {
  return (
    <section className="about section-space page-shell" id="sobre-mi" aria-labelledby="about-title">
      <Reveal className="section-kicker">
        <span>02</span>
        <span>Sobre mí</span>
        <span className="section-kicker__line" />
        <span>Perfil híbrido</span>
      </Reveal>

      <div className="about__heading-grid">
        <Reveal>
          <h2 className="section-title" id="about-title">
            Del mobiliario
            <br />a la <span className="text-accent">interfaz.</span>
          </h2>
        </Reveal>
        <Reveal className="about__side-note" delay={0.15}>
          <ArrowDownRight size={30} strokeWidth={1.2} />
          <p>
            Diseñar es entender
            <br />
            cómo se conectan las cosas.
          </p>
        </Reveal>
      </div>

      <div className="about__body-grid">
        <Reveal className="about__manifesto">
          <span className="about__manifesto-mark">ID</span>
          <span className="about__manifesto-line" />
          <span className="about__manifesto-mark about__manifesto-mark--accent">FE</span>
        </Reveal>
        <Reveal className="about__copy" delay={0.1}>
          <p>
            Vengo del diseño industrial: del mobiliario, el render y la materialidad. Después de
            trabajar con
            <strong> Morphosis/PASH</strong> y como director de diseño en{" "}
            <strong>GreenRiver</strong>, llevé esa forma de pensar al frontend.
          </p>
          <p>
            Hoy construyo sitios en WordPress y Elementor donde estructura, estética y funcionalidad
            trabajan juntas. La misma obsesión de siempre: que cada pieza tenga un propósito.
          </p>
        </Reveal>
      </div>

      <div className="stats-grid">
        <Reveal className="stat" delay={0}>
          <Counter to={4} prefix="+" />
          <p>
            años en
            <br />
            WordPress / Elementor
          </p>
        </Reveal>
        <Reveal className="stat" delay={0.1}>
          <Counter to={10} prefix="+" />
          <p>
            años diseñando
            <br />
            objetos y experiencias
          </p>
        </Reveal>
        <Reveal className="stat" delay={0.2}>
          <Counter to={2024} />
          <p>
            Solvo Global · Mirai
            <br />
            Frontend Web Developer
          </p>
        </Reveal>
      </div>
    </section>
  );
}
