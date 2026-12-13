import { createFileRoute } from "@tanstack/react-router";
import { About } from "../components/About";
import { CircuitMark } from "../components/CircuitMark";
import { Contact, Footer } from "../components/Contact";
import { Header } from "../components/Header";
import { Hero } from "../components/Hero";
import { Marquee } from "../components/Marquee";
import { ProjectGallery } from "../components/ProjectGallery";
import { Reveal } from "../components/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Santiago Acosta — Frontend Web Developer" },
      {
        name: "description",
        content:
          "Portafolio de Santiago Acosta, desarrollador Frontend WordPress y Elementor en Bogotá. Diseño web con mirada industrial.",
      },
      { property: "og:title", content: "Santiago Acosta — Diseño que se conecta" },
      {
        property: "og:description",
        content:
          "Desarrollo Frontend WordPress con ojo de diseñador industrial. Proyectos web, render 3D, mobiliario y marca.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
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
    <div className="site-shell">
      <Header />
      <main>
        <Hero />
        <CircuitDivider />

        <section
          className="work section-space page-shell"
          id="trabajo"
          aria-labelledby="work-title"
        >
          <Reveal className="section-kicker">
            <span>01</span>
            <span>Trabajo seleccionado</span>
            <span className="section-kicker__line" />
            <span>Web · Render · Diseño</span>
          </Reveal>
          <div className="work__heading">
            <Reveal>
              <h2 className="section-title" id="work-title">
                Ideas hechas
                <br />
                <span className="text-accent">para conectar.</span>
              </h2>
            </Reveal>
            <Reveal className="work__intro" delay={0.12}>
              <p>
                Una selección de proyectos donde el diseño digital, el espacio y la identidad se
                encuentran.
              </p>
              <span>2019 — 2026</span>
            </Reveal>
          </div>
          <ProjectGallery />
        </section>

        <Marquee />
        <About />
        <CircuitDivider />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
