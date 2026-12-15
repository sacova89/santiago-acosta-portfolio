import greenriverImage from "../../images/greenriver.png";
import hrSoftwareFinderImage from "../../images/hrsoftwarefinder.png";
import koolKatsImage from "../../images/kool kats.png";
import optimumErgoImage from "../../images/optimumergo.png";
import specializedImage from "../../images/specialized.png";
import standPromoImage from "../../images/stand promo.png";
import { skillGroups } from "./cv";

export type ProjectSection = "web" | "spatial" | "design";

export type Project = {
  title: string;
  category:
    | "Render"
    | "Web"
    | "Diseño industrial"
    | "Marca"
    | "Rendering"
    | "Industrial design"
    | "Brand identity";
  description: string;
  role: string;
  section: ProjectSection;
  art: "specialized" | "optimum" | "hr" | "greenriver" | "patprimo" | "koolkats" | "stand";
  image?: string;
};

// Imported images are bundled with the site so they work with the GitHub Pages base path.
const spanishProjects: Project[] = [
  {
    title: "Optimum Ergo",
    category: "Web",
    description: "Diseño del sitio web y migración de información a Elementor.",
    role: "Diseño web y migración de información a Elementor.",
    section: "web",
    art: "optimum",
    image: optimumErgoImage,
  },
  {
    title: "HR Software Finder",
    category: "Web",
    description: "Diseño e implementación del sitio web para una empresa de software de RRHH.",
    role: "Diseño e implementación web.",
    section: "web",
    art: "hr",
    image: hrSoftwareFinderImage,
  },
  {
    title: "GreenRiver Technology World",
    category: "Web",
    description:
      "Diseño, desarrollo y mantenimiento del sitio corporativo en WordPress y Elementor.",
    role: "Diseño y desarrollo web; mantenimiento y formularios condicionales.",
    section: "web",
    art: "greenriver",
    image: greenriverImage,
  },
  {
    title: "Tienda Specialized · Pereira",
    category: "Render",
    description:
      "Visualización 3D de espacios comerciales y mobiliario para la tienda Specialized en Pereira.",
    role: "Modelado y renderizado 3D de tiendas y mobiliario.",
    section: "spatial",
    art: "specialized",
    image: specializedImage,
  },
  {
    title: "Stand promocional",
    category: "Render",
    description: "Propuesta visual de un stand comercial y su mobiliario.",
    role: "Modelado y renderizado 3D de un espacio promocional.",
    section: "spatial",
    art: "stand",
    image: standPromoImage,
  },
  {
    title: "Patprimo · Montaje de mobiliario",
    category: "Diseño industrial",
    description:
      "Coordinación del diseño y producción de mobiliario, planimetrías y supervisión de instalación.",
    role: "Diseño, coordinación de producción y supervisión de instalación.",
    section: "design",
    art: "patprimo",
  },
  {
    title: "Kool Kats",
    category: "Marca",
    description: "Proyecto de identidad de marca.",
    role: "Diseño de marca.",
    section: "design",
    art: "koolkats",
    image: koolKatsImage,
  },
];

const englishProjects: Project[] = [
  {
    title: "Optimum Ergo",
    category: "Web",
    description: "Website design and content migration to Elementor.",
    role: "Website design and content migration to Elementor.",
    section: "web",
    art: "optimum",
    image: optimumErgoImage,
  },
  {
    title: "HR Software Finder",
    category: "Web",
    description: "Website design and implementation for an HR software company.",
    role: "Website design and implementation.",
    section: "web",
    art: "hr",
    image: hrSoftwareFinderImage,
  },
  {
    title: "GreenRiver Technology World",
    category: "Web",
    description:
      "Design, development, and maintenance of the corporate website in WordPress and Elementor.",
    role: "Web design and development, maintenance, and conditional forms.",
    section: "web",
    art: "greenriver",
    image: greenriverImage,
  },
  {
    title: "Specialized Store · Pereira",
    category: "Rendering",
    description:
      "3D visualization of commercial spaces and furniture for the Specialized store in Pereira.",
    role: "3D modeling and rendering of retail spaces and furniture.",
    section: "spatial",
    art: "specialized",
    image: specializedImage,
  },
  {
    title: "Promotional booth",
    category: "Rendering",
    description: "Visual concept for a commercial booth and its furniture.",
    role: "3D modeling and rendering of a promotional space.",
    section: "spatial",
    art: "stand",
    image: standPromoImage,
  },
  {
    title: "Patprimo · Furniture installation",
    category: "Industrial design",
    description:
      "Furniture design and production coordination, technical drawings, and installation supervision.",
    role: "Design, production coordination, and installation supervision.",
    section: "design",
    art: "patprimo",
  },
  {
    title: "Kool Kats",
    category: "Brand identity",
    description: "Brand identity project.",
    role: "Brand design.",
    section: "design",
    art: "koolkats",
    image: koolKatsImage,
  },
];

export const projectsByLanguage = { es: spanishProjects, en: englishProjects };
export const projects = spanishProjects;
export const skills = skillGroups.flatMap((group) => group.items);
