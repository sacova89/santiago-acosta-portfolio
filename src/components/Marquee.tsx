import { skills } from "../data/portfolio";

function MarqueeList({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="marquee__list" aria-hidden={hidden || undefined}>
      {skills.map((skill) => (
        <span className="marquee__item" key={skill}>
          {skill}
          <span className="marquee__node" />
        </span>
      ))}
    </div>
  );
}

export function Marquee() {
  return (
    <section className="marquee" aria-label="Habilidades y herramientas">
      <div className="marquee__track">
        <MarqueeList />
        <MarqueeList hidden />
      </div>
    </section>
  );
}
