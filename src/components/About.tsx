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
import { cvContent } from "../data/cv";
import { useLanguage } from "../i18n";
import { translations } from "../data/translations";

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
  const { language } = useLanguage();
  const copy = translations[language];
  const { identity, stats } = cvContent[language];

  return (
    <section className="about section-space page-shell" id="sobre-mi" aria-labelledby="about-title">
      <Reveal className="section-kicker">
        <span>02</span>
        <span>{copy.about.label}</span>
        <span className="section-kicker__line" />
        <span>{copy.about.kicker}</span>
      </Reveal>

      <div className="about__heading-grid">
        <Reveal>
          <h2 className="section-title" id="about-title">
            {copy.about.firstLine}
            <br />
            {copy.about.secondLine} <span className="text-accent">{copy.about.accent}</span>
          </h2>
        </Reveal>
        <Reveal className="about__side-note" delay={0.15}>
          <ArrowDownRight size={30} strokeWidth={1.2} />
          <p>
            {copy.about.sideNote[0]}
            <br />
            {copy.about.sideNote[1]}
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
          <p>{identity.profile}</p>
        </Reveal>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <Reveal className="stat" delay={index * 0.1} key={stat.value}>
            <Counter to={stat.value} prefix="+" />
            <p>{stat.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
