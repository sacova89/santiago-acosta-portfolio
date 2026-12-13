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
    description: "Visualización y render 3D para una experiencia comercial con carácter.",
    art: "specialized",
  },
  {
    title: "Optimum Ergo",
    category: "Web",
    description: "Diseño y desarrollo web con foco en claridad, rendimiento y experiencia.",
    art: "optimum",
  },
  {
    title: "HR Software Finder",
    category: "Web",
    description: "Una experiencia digital estructurada para hacer simple la búsqueda de software.",
    art: "hr",
  },
  {
    title: "GreenRiver Technology World",
    category: "Web",
    description: "Diseño y desarrollo de una presencia digital para tecnología e innovación.",
    art: "greenriver",
  },
  {
    title: "Specialized · Gráfica para vitrina",
    category: "Gráfica",
    description: "Gráfica comercial pensada para dialogar con el espacio y la marca.",
    art: "vitrina",
  },
  {
    title: "Patprimo · Montaje de mobiliario",
    category: "Diseño industrial",
    description: "Diseño y montaje de mobiliario comercial, de la forma a la materialidad.",
    art: "patprimo",
  },
  {
    title: "Kool Kats",
    category: "Marca",
    description: "Identidad visual y dirección de arte con una personalidad inconfundible.",
    art: "koolkats",
  },
];

export const skills = [
  "WordPress",
  "Elementor",
  "HTML",
  "CSS",
  "JavaScript",
  "Figma",
  "Render 3D",
  "Diseño industrial",
  "SEO",
];
