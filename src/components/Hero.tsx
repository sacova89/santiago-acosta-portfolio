import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowDownRight, Download } from "lucide-react";
import { useRef, type PointerEvent } from "react";
import { CircuitMark } from "./CircuitMark";
import { cvContent } from "../data/cv";
import { useLanguage } from "../i18n";
import { translations } from "../data/translations";
import { Button } from "./ui/button";

export function Hero() {
  const { language } = useLanguage();
  const copy = translations[language];
  const identity = cvContent[language].identity;
  const titleWords = [
    ...copy.hero.titleLineOne.map((word) => ({ word, accent: false, line: 1 })),
    ...(copy.hero.titleLineTwo ? [{ word: copy.hero.titleLineTwo, accent: false, line: 2 }] : []),
    { word: copy.hero.titleAccent, accent: true, line: 2 },
  ];
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 65, damping: 22 });
  const smoothY = useSpring(pointerY, { stiffness: 65, damping: 22 });
  const circuitX = useTransform(smoothX, [-0.5, 0.5], [-20, 20]);
  const circuitY = useTransform(smoothY, [-0.5, 0.5], [-16, 16]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4, -4]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 110]);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      className="hero page-shell"
      id="inicio"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      aria-labelledby="hero-title"
    >
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__edition" aria-hidden="true">
        {copy.hero.edition}
      </div>

      <div className="hero__layout">
        <div className="hero__content">
          <motion.div
            className="eyebrow hero__eyebrow"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : 0.25 }}
          >
            <span className="eyebrow__line" />
            {identity.title}
          </motion.div>

          <h1 className="hero__title" id="hero-title" aria-label={copy.hero.titleAccessible}>
            {[1, 2].map((line) => (
              <span className="hero__title-line" key={line} aria-hidden="true">
                {titleWords
                  .filter((item) => item.line === line)
                  .map((item) => {
                    const index = titleWords.indexOf(item);
                    return (
                      <span className="hero__word-mask" key={item.word}>
                        <motion.span
                          className={item.accent ? "text-accent" : undefined}
                          initial={reduceMotion ? false : { y: "115%", rotate: 3 }}
                          animate={{ y: 0, rotate: 0 }}
                          transition={{
                            duration: reduceMotion ? 0 : 1,
                            delay: reduceMotion ? 0 : 0.38 + index * 0.11,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        >
                          {item.word}
                        </motion.span>
                      </span>
                    );
                  })}
              </span>
            ))}
          </h1>

          <motion.div
            className="hero__intro"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.8, delay: reduceMotion ? 0 : 1.05 }}
          >
            <div className="hero__identity">
              <p className="hero__name">{identity.name}</p>
              <p>{identity.subtitle}</p>
            </div>
            <div className="hero__actions">
              <Button asChild className="button-primary h-auto shadow-none">
                <a href="#trabajo">
                  {copy.hero.viewWork} <ArrowDownRight size={20} strokeWidth={1.8} />
                </a>
              </Button>
              <Button asChild variant="link" className="hero__cv-link">
                <a href={identity.cvHref} download>
                  {copy.hero.downloadCv} <Download size={18} />
                </a>
              </Button>
            </div>
          </motion.div>
        </div>

        <motion.div className="hero__circuit-parallax" style={{ y: parallaxY }}>
          <motion.div
            className="hero__circuit"
            style={reduceMotion ? {} : { x: circuitX, y: circuitY, rotateX, rotateY }}
          >
            <div className="hero__circuit-orbit" aria-hidden="true" />
            <CircuitMark />
            <span className="hero__circuit-caption" aria-hidden="true">
              WORDPRESS + ELEMENTOR
            </span>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="hero__bottom"
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reduceMotion ? 0 : 1, delay: reduceMotion ? 0 : 1.4 }}
      >
        <div className="hero__location">
          <span className="status-dot" />
          {identity.location}
        </div>
        <a className="scroll-cue" href="#trabajo" aria-label={copy.hero.scroll}>
          <span>{copy.hero.scroll}</span>
          <span className="scroll-cue__icon">
            <ArrowDown size={17} />
          </span>
        </a>
        <span className="hero__discipline">{copy.hero.discipline}</span>
      </motion.div>
    </section>
  );
}
