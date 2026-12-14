const spanish = {
  identity: {
    name: "Santiago Andrés Acosta Covaleda",
    title: "Frontend Web Developer | WordPress Developer",
    location: "Bogotá, Colombia",
    subtitle:
      "Frontend Web Developer especializado en WordPress y Elementor, con formación en Diseño Industrial.",
    profile:
      "Más de 4 años de experiencia en WordPress y Elementor, maquetando desde Figma con CSS avanzado y plantillas dinámicas. Actualmente en Solvo Global para el cliente Mirai (España): sitios web de hoteles y migraciones del motor de reservas, en equipos ágiles con Jira y Git. Mi formación en Diseño Industrial aporta una visión centrada en el usuario.",
    cvHref: "/CV_Santiago_Acosta.pdf",
  },
  stats: [
    { value: 4, label: "años en WordPress y Elementor" },
    { value: 6, label: "sitios corporativos y 1 e-commerce como freelance" },
    { value: 45, label: "viajes de montaje de stands y mobiliario" },
  ],
  experience: [
    {
      role: "Frontend Web Developer (WordPress)",
      company: "Solvo Global – Cliente Mirai (España)",
      period: "Julio 2024 – Actualidad",
      details: [
        "Maquetación en WordPress con Elementor de sitios web de hoteles a partir de diseños en Figma.",
        "Migración del motor de reservas de Mirai en sitios propios y de clientes externos.",
        "Plantillas dinámicas: Single Post, Loop Grid y contenido dinámico.",
        "CSS avanzado: variables CSS y selectores :has() y :not().",
        "Sitios multilingües con WPML.",
        "Optimización de rendimiento con WP Rocket y Autoptimize.",
        "Gestión de tareas con Jira en equipos ágiles.",
      ],
    },
    {
      role: "Diseñador y Desarrollador Web Freelance",
      company: "Independiente",
      period: "Agosto 2020 – Julio 2024",
      details: [
        "Más de 6 sitios corporativos y 1 e-commerce en WordPress y Elementor.",
        "WooCommerce y ACF; interfaces con estándares HTML5 y CSS3; Git.",
        "Proyectos: sitio de calzado, bufete de abogados, dos empresas de software de RRHH y empresa de ergonomía.",
      ],
    },
    {
      role: "Director de Diseño",
      company: "GreenRiver Technology World",
      period: "Octubre 2019 – Marzo 2023",
      note: "En paralelo al freelance",
      details: [
        "Sitio corporativo en WordPress y Elementor y su mantenimiento.",
        "Contenido para redes sociales.",
        "Video con Filmora, Audition, Premiere y After Effects.",
        "Formularios condicionales en WordPress.",
      ],
    },
    {
      role: "Diseño Industrial — Jefe de Producción / Diseñador",
      company: "Morphosis Arquitectura y Diseño / PASH S.A.S.",
      period: "Abril 2016 – Marzo 2020",
      details: [
        "Coordinación de diseño, producción e instalación de mobiliario de alta gama para Clarins, Sportline, Tous, Casa Ideas, Patprimo y Seven Seven.",
        "Liderazgo del área de diseño: +45 viajes para peritajes y montaje de stands.",
        "Planimetrías y supervisión de instalación en Colombia y Panamá.",
      ],
    },
  ],
  skillGroups: [
    {
      name: "WordPress y constructores",
      items: ["WordPress", "Elementor", "Gutenberg", "Bricks", "Divi"],
    },
    { name: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Tailwind"] },
    { name: "E-commerce y contenido", items: ["WooCommerce", "ACF", "WPML"] },
    {
      name: "Herramientas y rendimiento",
      items: ["Git", "Jira", "Figma", "WP Rocket", "Autoptimize"],
    },
  ],
  education: [
    {
      title: "Diseñador Industrial",
      institution: "Universidad El Bosque, Bogotá D.C.",
      period: "Feb 2015",
    },
    {
      title: "Desarrollo Full Stack Nivel Intermedio (Bootcamp)",
      institution: "Talento Tech / Cymetria",
      period: "Mar–Jun 2024",
    },
    {
      title: "Diplomado Desarrollo de Videojuegos en Unity",
      institution: "Universidad Nacional de Colombia",
      period: "2023",
    },
    { title: "Inglés B2", institution: "Inglés sin Fronteras", period: "Jun–Dic 2023" },
  ],
  languages: [
    { name: "Español", level: "Nativo" },
    { name: "Inglés", level: "B2 (Professional Working)" },
  ],
};

const english = {
  identity: {
    name: "Santiago Andrés Acosta Covaleda",
    title: "Frontend Web Developer | WordPress Developer",
    location: "Bogotá, Colombia",
    subtitle:
      "Frontend Web Developer specializing in WordPress and Elementor, with a background in Industrial Design.",
    profile:
      "Over 4 years of experience building WordPress and Elementor websites from Figma designs, using advanced CSS and dynamic templates. Currently working at Solvo Global for client Mirai (Spain), building hotel websites and migrating booking engines as part of agile teams using Jira and Git. My Industrial Design background brings a user-centered perspective to my work.",
    cvHref: "/CV_Santiago_Acosta.pdf",
  },
  stats: [
    { value: 4, label: "years working with WordPress and Elementor" },
    { value: 6, label: "corporate websites and 1 freelance e-commerce site" },
    { value: 45, label: "trade show and furniture installation trips" },
  ],
  experience: [
    {
      role: "Frontend Web Developer (WordPress)",
      company: "Solvo Global – Mirai client (Spain)",
      period: "Jul 2024 – Present",
      details: [
        "Build hotel websites in WordPress with Elementor from Figma designs.",
        "Migrate Mirai booking engines across company and external client websites.",
        "Build dynamic templates: Single Post, Loop Grid, and dynamic content.",
        "Apply advanced CSS, including custom properties and :has() and :not() selectors.",
        "Build multilingual websites with WPML.",
        "Optimize website performance with WP Rocket and Autoptimize.",
        "Manage tasks with Jira in agile teams.",
      ],
    },
    {
      role: "Freelance Web Designer and Developer",
      company: "Independent",
      period: "Aug 2020 – Jul 2024",
      details: [
        "Built over 6 corporate websites and 1 e-commerce site with WordPress and Elementor.",
        "Worked with WooCommerce and ACF; built interfaces with HTML5 and CSS3; used Git.",
        "Projects included a footwear website, a law firm, two HR software companies, and an ergonomics company.",
      ],
    },
    {
      role: "Design Director",
      company: "GreenRiver Technology World",
      period: "Oct 2019 – Mar 2023",
      note: "Concurrent with freelance work",
      details: [
        "Built and maintained the corporate website in WordPress and Elementor.",
        "Created social media content.",
        "Produced video using Filmora, Audition, Premiere, and After Effects.",
        "Built conditional forms in WordPress.",
      ],
    },
    {
      role: "Industrial Designer — Production Manager / Designer",
      company: "Morphosis Arquitectura y Diseño / PASH S.A.S.",
      period: "Apr 2016 – Mar 2020",
      details: [
        "Coordinated the design, production, and installation of premium furniture for Clarins, Sportline, Tous, Casa Ideas, Patprimo, and Seven Seven.",
        "Led the design team, including 45+ trips for site assessments and trade show installations.",
        "Created technical drawings and supervised installations in Colombia and Panama.",
      ],
    },
  ],
  skillGroups: [
    {
      name: "WordPress and page builders",
      items: ["WordPress", "Elementor", "Gutenberg", "Bricks", "Divi"],
    },
    { name: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Tailwind"] },
    { name: "E-commerce and content", items: ["WooCommerce", "ACF", "WPML"] },
    {
      name: "Tools and performance",
      items: ["Git", "Jira", "Figma", "WP Rocket", "Autoptimize"],
    },
  ],
  education: [
    {
      title: "Industrial Designer",
      institution: "Universidad El Bosque, Bogotá D.C.",
      period: "Feb 2015",
    },
    {
      title: "Intermediate Full Stack Development (Bootcamp)",
      institution: "Talento Tech / Cymetria",
      period: "Mar–Jun 2024",
    },
    {
      title: "Diploma in Video Game Development with Unity",
      institution: "Universidad Nacional de Colombia",
      period: "2023",
    },
    { title: "English B2", institution: "Inglés sin Fronteras", period: "Jun–Dec 2023" },
  ],
  languages: [
    { name: "Spanish", level: "Native" },
    { name: "English", level: "B2 (Professional Working)" },
  ],
};

export const cvContent = { es: spanish, en: english };

export const identity = spanish.identity;
export const stats = spanish.stats;
export const experience = spanish.experience;
export const skillGroups = spanish.skillGroups;
export const education = spanish.education;
export const languages = spanish.languages;
