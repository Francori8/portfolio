// Datos personales y enlaces. Todo lo que se repite en el sitio sale de acá.

export const site = {
  name: 'Franco Orizonte',
  url: 'https://francoorizonte.com',
  title: 'Franco Orizonte — Desarrollador Full-Stack',
  description:
    'Desarrollador Full-Stack. Sistemas web de punta a punta, arquitecturas backend robustas, aplicaciones offline-first y herramientas de software. Técnico Universitario en Programación Informática (UNQ).',
  role: 'Desarrollador full-stack',
  location: 'Quilmes, Buenos Aires',
  bio: 'Desarrollo sistemas web de punta a punta: arquitecturas backend robustas, aplicaciones offline-first y herramientas de software.',
  about:
    'Me recibí de Técnico Universitario en Programación Informática en la Universidad Nacional de Quilmes, donde sigo con la Licenciatura en Informática y soy auxiliar docente en Programación Concurrente.',
  email: 'contacto@francoorizonte.com',
  altEmail: 'francoorizonte@gmail.com',
  links: {
    github: 'https://github.com/Francori8',
    linkedin: 'https://www.linkedin.com/in/franco-orizonte-894a76221/',
  },
  sourceRepo: 'https://github.com/Francori8/portfolio',
} as const;

export const nav = [
  { href: '#experiencia', label: 'Experiencia' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#contacto', label: 'Contacto' },
] as const;
