export interface ProjectLink {
  /** Define el ícono. `private` se muestra como texto, sin link. */
  kind: 'demo' | 'repo' | 'release' | 'private';
  label: string;
  href?: string;
}

/**
 * Captura de pantalla de un proyecto. Para mostrarla, guardala en `public/projects/<id>/`
 * y completá `src` (ej. '/projects/feed/panel.webp'). Sin `src` no se muestra en producción;
 * en `npm run dev` aparece un recuadro indicando dónde va.
 */
export interface ProjectMedia {
  frame: 'phone' | 'display';
  label: string;
  alt: string;
  src?: string;
}

export interface FeaturedProject {
  id: string;
  name: string;
  tagline: string;
  meta: string;
  problem: string;
  highlights: string[];
  stack: string[];
  links: ProjectLink[];
  media?: ProjectMedia[];
}

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  links: ProjectLink[];
}

export const featuredProjects: FeaturedProject[] = [
  {
    id: 'feed',
    name: 'Feed',
    tagline: 'Plataforma SaaS de cartelería digital',
    meta: 'Multi-tenant · offline-first',
    problem:
      'Permite administrar de forma remota, desde el celular, las pantallas de un comercio: fotos, videos, listas de precios editables, widgets y alertas. El contenido se sigue reproduciendo aunque se corte internet.',
    highlights: [
      'Arquitectura multi-tenant: cada cliente gestiona sus pantallas y contenidos de forma aislada.',
      'Reproductor en TypeScript vanilla, sin frameworks, pensado para TV Boxes con hardware viejo (Chrome 51).',
      'Reproducción offline con Service Worker y Cache API.',
      'Más de 330 tests de integración y E2E, con node:test y Puppeteer sobre Chrome real.',
      'Imagen Docker, CI en GitHub Actions, despliegue en Railway y medios en Cloudflare R2.',
    ],
    stack: ['TypeScript', 'Fastify', 'PostgreSQL', 'Zod', 'esbuild', 'Service Worker', 'Puppeteer', 'Docker', 'Cloudflare R2', 'Railway'],
    links: [
      { kind: 'demo', label: 'feed.francoorizonte.com', href: 'https://feed.francoorizonte.com' },
      { kind: 'private', label: 'Repositorio privado' },
    ],
    media: [
      { frame: 'phone', label: 'Panel de administración', alt: 'Panel de administración de Feed en un celular' },
      { frame: 'display', label: 'Reproductor', alt: 'Reproductor de Feed mostrando contenido en una pantalla comercial' },
    ],
  },
  {
    id: 'hiveai',
    name: 'HiveAI',
    tagline: 'Agente de IA de escritorio',
    meta: 'Coautor · Trabajo de Inserción Profesional (UNQ) · GPL-3.0',
    problem:
      'Extensiones de IA (plugins, reglas y base de conocimiento) que funcionan igual con modelos locales o en la nube, sin quedar atado a un proveedor.',
    highlights: [
      'Arquitectura microkernel: un núcleo mínimo que se extiende con plugins.',
      'App de escritorio con Deno, React, Vite, Tailwind CSS y shadcn/ui.',
      'Grafos de agente con LangGraph y modelos locales con Ollama.',
      'Releases automatizados para Linux y Windows con GitHub Actions.',
    ],
    stack: ['Deno', 'React', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'LangGraph', 'Ollama', 'GitHub Actions'],
    links: [
      { kind: 'repo', label: 'Repositorio', href: 'https://github.com/MaxiBorrajo/HiveAI' },
      { kind: 'release', label: 'Descargas', href: 'https://github.com/MaxiBorrajo/HiveAI/releases' },
    ],
  },
  {
    id: 'simulador-threads',
    name: 'Simulador de Threads',
    tagline: 'Intérprete y visualizador de concurrencia',
    meta: 'Herramienta educativa',
    problem:
      'Sirve para depurar paso a paso condiciones de carrera y deadlocks ejecutando pseudocódigo concurrente. La idea es hacer visible lo que normalmente no se ve: en qué punto el scheduler interrumpe a cada thread.',
    highlights: [
      'Intérprete propio, escrito desde cero en JavaScript, HTML y CSS, sin frameworks.',
      'Variables globales y locales, funciones, clases y listas.',
      'Semáforos débiles y fuertes.',
      'Scheduler no determinístico con sesgo configurable y traza de ejecución paso a paso.',
    ],
    stack: ['JavaScript', 'HTML', 'CSS'],
    links: [
      { kind: 'demo', label: 'Demo', href: 'https://simuladorthreads.francoorizonte.com' },
      { kind: 'repo', label: 'Repositorio', href: 'https://github.com/Francori8/simuladorThreads' },
    ],
  },
];

export const otherProjects: Project[] = [
  {
    id: 'guniver',
    name: 'guniver',
    tagline: 'Planificador de carreras universitarias',
    description:
      'Muestra el plan de estudios como un grafo de correlativas, permite seguir el avance y tiene un repositorio de materiales con auditoría.',
    stack: ['NestJS', 'MikroORM', 'PostgreSQL', 'Next.js', 'React Flow', 'dagre', 'Cloudinary'],
    links: [
      { kind: 'demo', label: 'Demo', href: 'https://guniver-front.vercel.app' },
      { kind: 'repo', label: 'Backend', href: 'https://github.com/Francori8/guniver-back' },
    ],
  },
  {
    id: 'formdynamic',
    name: 'FormDynamic',
    tagline: 'Motor de formularios extensible por plugins',
    description:
      'Formularios dinámicos al estilo Google Forms: editor drag-and-drop, lógica condicional, webhooks, exportación a CSV/JSON y verificación por código al email.',
    stack: ['NestJS', 'Next.js', 'PostgreSQL (jsonb)', 'Prisma', 'Turborepo'],
    links: [{ kind: 'repo', label: 'Repositorio', href: 'https://github.com/Francori8/formDynamic' }],
  },
  {
    id: 'talilla',
    name: 'Talilla',
    tagline: 'Sitio web de emprendimiento',
    description: 'Landing y catálogo web para un emprendimiento.',
    stack: ['React', 'Vite'],
    links: [{ kind: 'demo', label: 'talilla.vercel.app', href: 'https://talilla.vercel.app' }],
  },
];
