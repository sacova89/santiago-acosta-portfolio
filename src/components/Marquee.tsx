import { cvContent } from "../data/cv";
import { useLanguage } from "../i18n";
import { translations } from "../data/translations";

function MarqueeList({ skills, hidden = false }: { skills: string[]; hidden?: boolean }) {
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
  const { language } = useLanguage();
  const skills = cvContent[language].skillGroups.flatMap((group) => group.items);

  return (
    <section className="marquee" aria-label={translations[language].projects.marqueeLabel}>
      <div className="marquee__track">
        <MarqueeList skills={skills} />
        <MarqueeList skills={skills} hidden />
      </div>
    </section>
  );
}
