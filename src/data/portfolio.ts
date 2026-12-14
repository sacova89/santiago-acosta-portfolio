import { skillGroups } from "./cv";

export type Project = {
  title: string;
  category: "Render" | "Web" | "Diseño industrial" | "Marca";
  description: string;
  role: string;
  art: "specialized" | "optimum" | "hr" | "greenriver" | "patprimo" | "koolkats";
  image?: string;
};

// To replace an artwork with a final image, add image: "/images/project-name.jpg".
// The layout, reveal animation, hover treatment, and modal will use it automatically.
export const projects: Project[] = [
  {
    title: "Tienda Specialized · Pereira",
    category: "Render",
    description: "Visualización 3D de espacios comerciales y mobiliario para la tienda Specialized en Pereira.",
    role: "Modelado y renderizado 3D de tiendas y mobiliario.",
    art: "specialized",
  },
  {
    title: "Optimum Ergo",
    category: "Web",
    description: "Diseño del sitio web y migración de información a Elementor.",
    role: "Diseño web y migración de información a Elementor.",
    art: "optimum",
  },
  {
    title: "HR Software Finder",
    category: "Web",
    description: "Diseño e implementación del sitio web para una empresa de software de RRHH.",
    role: "Diseño e implementación web.",
    art: "hr",
  },
  {
    title: "GreenRiver Technology World",
    category: "Web",
    description: "Diseño, desarrollo y mantenimiento del sitio corporativo en WordPress y Elementor.",
    role: "Diseño y desarrollo web; mantenimiento y formularios condicionales.",
    art: "greenriver",
  },
  {
    title: "Patprimo · Montaje de mobiliario",
    category: "Diseño industrial",
    description: "Coordinación del diseño y producción de mobiliario, planimetrías y supervisión de instalación.",
    role: "Diseño, coordinación de producción y supervisión de instalación.",
    art: "patprimo",
  },
  {
    title: "Kool Kats",
    category: "Marca",
    description: "Proyecto de identidad de marca.",
    role: "Diseño de marca.",
    art: "koolkats",
  },
];

export const skills = skillGroups.flatMap((group) => group.items);
