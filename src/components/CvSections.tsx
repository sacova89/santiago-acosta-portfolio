import { education, experience, languages, skillGroups } from "../data/cv";
import { Reveal } from "./Reveal";

export function Experience() {
  return (
    <section
      className="cv-section section-space page-shell"
      id="experiencia"
      aria-labelledby="experience-title"
    >
      <Reveal className="section-kicker">
        <span>03</span>
        <span>Experiencia</span>
        <span className="section-kicker__line" />
        <span>WordPress · Diseño Industrial</span>
      </Reveal>
      <Reveal>
        <h2 className="section-title" id="experience-title">
          Experiencia <span className="text-accent">profesional.</span>
        </h2>
      </Reveal>
      <div className="cv-timeline">
        {experience.map((job, index) => (
          <Reveal className="cv-timeline__item" key={job.company} delay={(index % 2) * 0.1}>
            <div className="cv-timeline__date">
              <span>{job.period}</span>
              {"note" in job && <p>{job.note}</p>}
            </div>
            <div className="cv-timeline__content">
              <h3>{job.role}</h3>
              <p className="cv-timeline__company">{job.company}</p>
              <ul>
                {job.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section
      className="cv-section section-space page-shell"
      id="habilidades"
      aria-labelledby="skills-title"
    >
      <Reveal className="section-kicker">
        <span>04</span>
        <span>Habilidades</span>
        <span className="section-kicker__line" />
        <span>Herramientas y tecnologías</span>
      </Reveal>
      <Reveal>
        <h2 className="section-title" id="skills-title">
          Habilidades <span className="text-accent">técnicas.</span>
        </h2>
      </Reveal>
      <div className="cv-skills">
        {skillGroups.map((group, index) => (
          <Reveal className="cv-skills__group" key={group.name} delay={(index % 2) * 0.1}>
            <h3>{group.name}</h3>
            <ul>
              {group.items.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Education() {
  return (
    <section
      className="cv-section section-space page-shell"
      id="formacion"
      aria-labelledby="education-title"
    >
      <Reveal className="section-kicker">
        <span>05</span>
        <span>Formación</span>
        <span className="section-kicker__line" />
        <span>Educación e idiomas</span>
      </Reveal>
      <Reveal>
        <h2 className="section-title" id="education-title">
          Formación <span className="text-accent">académica.</span>
        </h2>
      </Reveal>
      <div className="cv-education">
        {education.map((item, index) => (
          <Reveal className="cv-education__item" key={item.title} delay={(index % 2) * 0.1}>
            <span>{item.period}</span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.institution}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal className="cv-languages">
        <h3>Idiomas</h3>
        <dl>
          {languages.map((language) => (
            <div key={language.name}>
              <dt>{language.name}</dt>
              <dd>{language.level}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
