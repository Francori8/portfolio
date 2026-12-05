export interface Job {
  id: string;
  name: string;
  period: string;
  role?: string;
  summary: string;
  scope?: string[];
  stack?: { group: string; items: string[] }[];
}

const tandaflow: Job = {
  id: 'tandaflow',
  name: 'Tandaflow',
  period: '2025 – hoy',
  role: 'Desarrollador full-stack, uno de los tres autores principales',
  summary:
    'Plataforma integral de gestión para un astillero, en producción desde 2025. Cubre la operación completa, desde la reparación de buques hasta las finanzas:',
  scope: [
    'Proyectos de reparación de buques y órdenes de trabajo',
    'Presupuestos y portal de armadores',
    'Finanzas: facturación, compromisos y flujo de caja',
    'Gestión de personal y horas',
    'Formularios dinámicos',
  ],
  stack: [
    { group: 'Frontend y mobile', items: ['Next.js', 'React', 'Expo'] },
    { group: 'Backend', items: ['NestJS', 'MikroORM', 'BullMQ', 'Redis'] },
    { group: 'Datos', items: ['PostgreSQL', 'SQL Server', 'migradores de datos en Python y TypeScript'] },
    {
      group: 'Integraciones',
      items: ['AWS S3 y SQS', 'Google Workspace', 'Claude (Anthropic)', 'PDFs generados con Typst'],
    },
  ],
};

const talawa: Job = {
  id: 'talawa',
  name: 'Talawa',
  period: 'Abr – May 2025',
  summary: 'Migración de una interfaz mobile a una interfaz web.',
};

export const experience: Job[] = [tandaflow, talawa];

export const teaching = [
  {
    subject: 'Programación Concurrente',
    org: 'UNQ',
    roles: [
      { role: 'Auxiliar docente', period: '2026 – hoy' },
      { role: 'Ayudante', period: '1C 2024 – 2C 2025' },
    ],
  },
  {
    subject: 'Programación Orientada a Objetos 1',
    org: 'UNQ',
    roles: [{ role: 'Ayudante', period: '2C 2023 – 2C 2025' }],
  },
];

export const education = [
  {
    title: 'Técnico Universitario en Programación Informática',
    org: 'Universidad Nacional de Quilmes',
    period: '2026',
  },
  {
    title: 'Licenciatura en Informática',
    org: 'Universidad Nacional de Quilmes',
    period: 'En curso',
  },
];
