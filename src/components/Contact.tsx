import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { useRef, type PointerEvent } from "react";
import { cvContent } from "../data/cv";
import { translations } from "../data/translations";
import { useLanguage } from "../i18n";
import { Reveal } from "./Reveal";

function MagneticEmail({ subject }: { subject: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 180, damping: 16, mass: 0.25 });
  const springY = useSpring(y, { stiffness: 180, damping: 16, mass: 0.25 });

  const handleMove = (event: PointerEvent<HTMLAnchorElement>) => {
    if (reduceMotion || event.pointerType !== "mouse" || !ref.current) return;
    const bounds = ref.current.getBoundingClientRect();
    x.set((event.clientX - bounds.left - bounds.width / 2) * 0.08);
    y.set((event.clientY - bounds.top - bounds.height / 2) * 0.18);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      className="contact__email"
      href={`mailto:diproyectoscom@gmail.com?subject=${encodeURIComponent(subject)}`}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      style={reduceMotion ? {} : { x: springX, y: springY }}
    >
      <span>diproyectoscom@gmail.com</span>
      <ArrowUpRight className="contact__email-arrow" strokeWidth={1.2} />
    </motion.a>
  );
}

export function Contact() {
  const { language } = useLanguage();
  const copy = translations[language];

  return (
    <section
      className="contact section-space page-shell"
      id="contacto"
      aria-labelledby="contact-title"
    >
      <Reveal className="section-kicker">
        <span>06</span>
        <span>{copy.contact.label}</span>
        <span className="section-kicker__line" />
        <span>WordPress · Elementor</span>
      </Reveal>

      <Reveal>
        <h2 className="contact__title" id="contact-title">
          {copy.contact.titleFirst}
          <br />
          <span className="text-accent">{copy.contact.titleAccent}</span>
        </h2>
      </Reveal>

      <Reveal className="contact__email-wrap" delay={0.12}>
        <span className="contact__label">{copy.contact.available}</span>
        <MagneticEmail subject={copy.projects.emailSubject} />
      </Reveal>

      <div className="contact__details">
        <Reveal className="contact__direct">
          <span className="contact__label">{copy.contact.call}</span>
          <a href="tel:+573188474126">+57 318 847 4126</a>
        </Reveal>
        <Reveal className="contact__socials" delay={0.1}>
          <a href="https://linkedin.com/in/sacova89" target="_blank" rel="noreferrer">
            <span>LinkedIn</span>
            <span className="contact__social-handle">/in/sacova89</span>
            <ArrowUpRight size={22} strokeWidth={1.5} />
          </a>
          <a href="https://github.com/sacova89" target="_blank" rel="noreferrer">
            <span>GitHub</span>
            <span className="contact__social-handle">/sacova89</span>
            <ArrowUpRight size={22} strokeWidth={1.5} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  const { language } = useLanguage();
  const identity = cvContent[language].identity;
  const copy = translations[language].contact;

  return (
    <footer className="footer page-shell">
      <p>© 2026 Santiago Acosta · Bogotá, Colombia</p>
      <p className="footer__note">{identity.title}</p>
      <a href="#inicio" aria-label={copy.backToTopAria}>
        {copy.backToTop} <ArrowUp size={16} />
      </a>
    </footer>
  );
}
