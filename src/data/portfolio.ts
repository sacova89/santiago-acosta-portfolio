import { skillGroups } from "./cv";

export type Project = {
  title: string;
  category: "Render" | "Web" | "Gráfica" | "Diseño industrial" | "Marca";
  description: string;
  art: "specialized" | "optimum" | "hr" | "greenriver" | "vitrina" | "patprimo" | "koolkats";
  image?: string;
};

// To replace an artwork with a final image, add image: "/images/project-name.jpg".
// The layout, reveal animation, hover treatment, and modal will use it automatically.
export const projects: Project[] = [
  {
    title: "Tienda Specialized · Pereira",
    category: "Render",
    description: "Render",
    art: "specialized",
  },
  {
    title: "Optimum Ergo",
    category: "Web",
    description: "Web · Empresa de ergonomía",
    art: "optimum",
  },
  {
    title: "HR Software Finder",
    category: "Web",
    description: "Web · Software de RRHH",
    art: "hr",
  },
  {
    title: "GreenRiver Technology World",
    category: "Web",
    description: "Web",
    art: "greenriver",
  },
  {
    title: "Specialized · Gráfica para vitrina",
    category: "Gráfica",
    description: "Gráfica para vitrina",
    art: "vitrina",
  },
  {
    title: "Patprimo · Montaje de mobiliario",
    category: "Diseño industrial",
    description: "Montaje de mobiliario",
    art: "patprimo",
  },
  {
    title: "Kool Kats",
    category: "Marca",
    description: "Marca",
    art: "koolkats",
  },
];

export const skills = skillGroups.flatMap((group) => group.items);
