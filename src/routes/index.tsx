import { createFileRoute } from "@tanstack/react-router";
import { Experience, Skills, Education } from "../components/CvSections";
import { About } from "../components/About";
import { CircuitMark } from "../components/CircuitMark";
import { Contact, Footer } from "../components/Contact";
import { Header } from "../components/Header";
import { Hero } from "../components/Hero";
import { Marquee } from "../components/Marquee";
import { ProjectGallery } from "../components/ProjectGallery";
import { Reveal } from "../components/Reveal";
import { LanguageProvider, useLanguage } from "../i18n";
import { translations } from "../data/translations";

const portfolioUrl = "https://sacova89.github.io/santiago-acosta-portfolio/";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Santiago Acosta · Frontend Web Developer WordPress · Bogotá" },
      {
        name: "description",
        content:
          "Santiago Andrés Acosta Covaleda, Frontend Web Developer especializado en WordPress y Elementor en Bogotá, con más de 4 años de experiencia y formación en Diseño Industrial.",
      },
      {
        property: "og:title",
        content: "Santiago Acosta · Frontend Web Developer WordPress · Bogotá",
      },
      {
        property: "og:description",
        content:
          "Frontend Web Developer especializado en WordPress y Elementor, con formación en Diseño Industrial. Experiencia, proyectos y contacto en Bogotá.",
      },
      { property: "og:url", content: portfolioUrl },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: portfolioUrl }],
  }),
  component: Index,
});

function CircuitDivider() {
  return (
    <div className="circuit-divider page-shell" aria-hidden="true">
      <CircuitMark divider />
    </div>
  );
}

function Index() {
  return (
    <LanguageProvider>
      <PortfolioPage />
    </LanguageProvider>
  );
}

function PortfolioPage() {
  const { language } = useLanguage();
  const copy = translations[language];

  return (
    <div className="site-shell">
      <Header />
      <main lang={language}>
        <Hero />
        <CircuitDivider />

        <section
          className="work section-space page-shell"
          id="trabajo"
          aria-labelledby="work-title"
        >
          <Reveal className="section-kicker">
            <span>01</span>
            <span>{copy.work.label}</span>
            <span className="section-kicker__line" />
            <span>{copy.work.kicker}</span>
          </Reveal>
          <div className="work__heading">
            <Reveal>
              <h2 className="section-title" id="work-title">
                {copy.work.titleFirst}
                <br />
                <span className="text-accent">{copy.work.titleAccent}</span>
              </h2>
            </Reveal>
            <Reveal className="work__intro" delay={0.12}>
              <p>{copy.work.description}</p>
            </Reveal>
          </div>
          <ProjectGallery />
        </section>

        <Marquee />
        <About />
        <Experience />
        <Skills />
        <Education />
        <CircuitDivider />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
