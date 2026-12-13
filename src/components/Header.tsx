import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  { label: "Trabajo", href: "#trabajo" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Contacto", href: "#contacto" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <motion.header
      className="site-header"
      initial={reduceMotion ? false : { y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: reduceMotion ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="site-header__inner page-shell">
        <a className="brand" href="#inicio" aria-label="Santiago Acosta, volver al inicio">
          <span>santiago</span>
          <span className="brand__slash">/</span>
          <span>acosta</span>
        </a>

        <nav className="desktop-nav" aria-label="Navegación principal">
          {links.map((link, index) => (
            <a key={link.href} href={link.href} className="nav-link">
              <span className="nav-link__index">0{index + 1}</span>
              {link.label}
            </a>
          ))}
        </nav>

        <a className="header-status" href="#contacto">
          <span className="status-dot" />
          Disponible
          <ArrowUpRight size={15} strokeWidth={1.8} />
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Navegación móvil"
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.3 }}
          >
            <div className="mobile-nav__inner page-shell">
              {links.map((link, index) => (
                <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
                  <span>0{index + 1}</span>
                  {link.label}
                  <ArrowUpRight size={22} />
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
