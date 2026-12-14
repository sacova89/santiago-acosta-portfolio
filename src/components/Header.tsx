import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Languages, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguage } from "../i18n";
import { translations } from "../data/translations";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const { language, setLanguage } = useLanguage();
  const copy = translations[language];
  const links = [
    { label: copy.header.work, href: "#trabajo" },
    { label: copy.header.about, href: "#sobre-mi" },
    { label: copy.header.contact, href: "#contacto" },
  ];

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
        <a className="brand" href="#inicio" aria-label={copy.header.home}>
          <span>santiago</span>
          <span className="brand__slash">/</span>
          <span>acosta</span>
        </a>

        <nav className="desktop-nav" aria-label={copy.header.navigation}>
          {links.map((link, index) => (
            <a key={link.href} href={link.href} className="nav-link">
              <span className="nav-link__index">0{index + 1}</span>
              {link.label}
            </a>
          ))}
        </nav>

        <button
          className="language-toggle"
          type="button"
          aria-label={copy.header.changeLanguage}
          aria-pressed={language === "en"}
          onClick={() => setLanguage(language === "es" ? "en" : "es")}
        >
          <Languages size={16} aria-hidden="true" />
          <span className={language === "es" ? "language-toggle__active" : undefined}>ES</span>
          <span className="language-toggle__divider" aria-hidden="true">
            /
          </span>
          <span className={language === "en" ? "language-toggle__active" : undefined}>EN</span>
        </button>

        <a className="header-status" href="#contacto">
          <span className="status-dot" />
          {copy.header.available}
          <ArrowUpRight size={15} strokeWidth={1.8} />
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? copy.header.closeMenu : copy.header.openMenu}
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
            aria-label={copy.header.mobileNavigation}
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
