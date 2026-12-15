import { describe, expect, it } from "vitest";
import { cvContent, education, experience, skillGroups, stats } from "../data/cv";
import { projects, skills } from "../data/portfolio";

describe("Verified CV facts", () => {
  it("uses the supplied WordPress experience counter of +4", () => {
    expect(stats[0]?.value).toBe(4);
  });
  it("uses the supplied freelance corporate-site counter of +6", () => {
    expect(stats[1]?.value).toBe(6);
  });
  it("uses the supplied installation-trip counter of +45", () => {
    expect(stats[2]?.value).toBe(45);
  });
  it("keeps the same verified counter values in the English CV", () => {
    expect(cvContent.en.stats.map(({ value }) => value)).toEqual([4, 6, 45]);
  });
  it("lists employment periods newest first without invented dates", () => {
    expect(experience.map((job) => job.period)).toEqual([
      "Julio 2024 – Actualidad",
      "Agosto 2020 – Julio 2024",
      "Octubre 2019 – Marzo 2023",
      "Abril 2016 – Marzo 2020",
    ]);
  });
  it("keeps the supplied education dates", () => {
    expect(education.map((item) => item.period)).toEqual([
      "Feb 2015",
      "Mar–Jun 2024",
      "2023",
      "Jun–Dic 2023",
    ]);
  });
  it("shows seven selected projects with completed contributions", () => {
    expect(projects).toHaveLength(7);
    expect(projects.some(({ title }) => title.toLowerCase().includes("vitrina"))).toBe(false);
    expect(projects.every(({ role }) => role.trim().length > 0)).toBe(true);
    expect(projects.map(({ role }) => role)).not.toContain("[por completar]");
    expect(projects.find(({ art }) => art === "specialized")?.role).toBe(
      "Modelado y renderizado 3D de tiendas y mobiliario.",
    );
    expect(projects.find(({ art }) => art === "optimum")?.role).toBe(
      "Diseño web y migración de información a Elementor.",
    );
    expect(projects.find(({ art }) => art === "hr")?.role).toBe("Diseño e implementación web.");
  });
  it("uses only the supplied technologies in both skill views", () => {
    const supplied = [
      "WordPress",
      "Elementor",
      "Gutenberg",
      "Bricks",
      "Divi",
      "HTML5",
      "CSS3",
      "JavaScript",
      "Bootstrap",
      "Tailwind",
      "WooCommerce",
      "ACF",
      "WPML",
      "Git",
      "Jira",
      "Figma",
      "WP Rocket",
      "Autoptimize",
    ];
    expect(skills).toEqual(supplied);
    expect(skillGroups.flatMap((group) => group.items)).toEqual(supplied);
  });
});
