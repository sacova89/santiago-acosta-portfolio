# Santiago Acosta Portfolio (02)

Build a striking, animated single-page portfolio for Santiago Acosta, Frontend Web Developer (WordPress/Elementor) with an industrial design background, based in Bogotá, Colombia. Spanish language. Dark premium look.

PALETTE (from his logo): deep petrol blue #0B1F2A (background), #132C3A (panels), #436E8E (secondary blue), mustard #E8A935 (accent), white and #DBE7EE for text. Fonts: Syne (bold, huge headings) + Inter (body).

SIGNATURE ELEMENT: an animated circuit graphic (logo lines and nodes). SVG viewBox 0 0 400 300: white stroked paths "M40 150H370", "M30 250H90L190 60H290", blue #436E8E path "M130 250L220 205H370", stroke-width 12, round caps; circles at (40,150) r24 white, (370,150) r18 white, (310,60) r44 mustard, (40,250) r30 mustard. Animate lines drawing themselves on load (stroke-dashoffset), nodes popping in, then a subtle pulse on the mustard nodes. Use it large in the hero and as a thin animated divider between sections.

SECTIONS:
1. Header: "santiago/acosta" (the slash in mustard) + links Trabajo, Sobre mí, Contacto; sticky with blur.
2. Hero: giant headline "Diseño que se conecta." (the word "conecta." in mustard) with a staggered word reveal, subtitle "Desarrollador Frontend WordPress con ojo de diseñador industrial", button "Ver mi trabajo", the animated circuit on the right, a scroll indicator. Slight parallax/mouse-follow on the circuit.
3. Trabajo seleccionado: large project cards with hover zoom, mustard category tags, reveal on scroll, and a mustard cursor-follow "Ver" bubble. Projects: Tienda Specialized · Pereira (Render), Optimum Ergo (Web), HR Software Finder (Web), GreenRiver Technology World (Web), Specialized · Gráfica para vitrina, Patprimo · Montaje de mobiliario, Kool Kats (Marca). Use elegant gradient placeholders in palette colors for images, easy to swap later.
4. Marquee strip of skills scrolling infinitely: WordPress, Elementor, HTML, CSS, JavaScript, Figma, Render 3D, Diseño industrial, SEO.
5. Sobre mí: "Del mobiliario a la interfaz." with animated counters: +4 años en WordPress/Elementor, +10 años diseñando, 2024 Solvo Global · Mirai. Short paragraph about moving from industrial design (Morphosis/PASH, GreenRiver design director) into frontend web development.
6. Contacto: giant "¿Hacemos algo juntos?", email diproyectoscom@gmail.com in mustard with a magnetic hover, phone +57 318 847 4126, LinkedIn linkedin.com/in/sacova89, GitHub github.com/sacova89.
7. Footer: "© 2026 Santiago Acosta · Bogotá, Colombia".

TECH: React + Tailwind, use framer-motion for animations, respect prefers-reduced-motion, fully responsive and mobile-friendly, smooth scrolling. Make it feel bold, editorial and memorable, not a template.

## Sitio publicado

Visita el [portafolio de Santiago Acosta](https://sacova89.github.io/santiago-acosta-portfolio/).

## Desarrollo local

Requiere Node.js y Bun.

```sh
bun install --frozen-lockfile
bun run dev
```

Para validar el proyecto, ejecuta `bun run test` y `bun run build`.

Los cambios enviados a `main` se compilan y publican en GitHub Pages mediante GitHub Actions.
En la configuración del repositorio, selecciona **Settings → Pages → Source: GitHub Actions** para habilitar la publicación inicial.
