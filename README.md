# francoorizonte.com

Portafolio personal de **Franco Orizonte**, desarrollador full-stack. Sitio estático de una sola página, rápido, accesible y _mobile-first_, con tema claro y oscuro.

**Sitio:** [francoorizonte.com](https://francoorizonte.com)

## Stack

- **[Astro 7](https://astro.build)**: generación estática, sin JavaScript de framework en el cliente.
- **[Tailwind CSS 4](https://tailwindcss.com)**: integrado vía `@tailwindcss/vite`, con tokens de color semánticos para ambos temas.
- **TypeScript** en modo estricto, verificado con `astro check`.
- **Fuentes self-hosted** con Fontsource (Newsreader para títulos, IBM Plex Sans para texto), sin requests a terceros.
- **[@astrojs/sitemap](https://docs.astro.build/en/guides/integrations-guide/sitemap/)** para el sitemap.
- Pensado para desplegar en **Cloudflare Pages**.

El único JavaScript del cliente son dos scripts chicos: el cambio de tema (con detección de la preferencia del sistema y sin flash al cargar) y el botón para copiar el email.

## Requisitos

- **Node.js 24** (mínimo 22.23.4, que exige Astro 7.4). La versión está fijada en [`.node-version`](.node-version); con [fnm](https://github.com/Schniz/fnm) o nvm se toma sola:

  ```sh
  fnm use   # o: nvm use
  ```

## Desarrollo local

```sh
npm install
npm run dev       # servidor de desarrollo en http://localhost:4321
```

| Comando           | Qué hace                                                |
| ----------------- | ------------------------------------------------------- |
| `npm run dev`     | Servidor de desarrollo con recarga en caliente           |
| `npm run build`   | Compila el sitio estático en `dist/`                     |
| `npm run preview` | Sirve `dist/` localmente para revisar el build           |
| `npm run check`   | Chequeo de tipos y diagnósticos de Astro                 |

## Estructura

```text
├── public/                  # Archivos servidos tal cual
│   ├── _headers             # Headers de seguridad y caché para Cloudflare Pages
│   ├── favicon.svg
│   └── robots.txt
└── src/
    ├── data/                # Contenido del sitio (datos tipados)
    │   ├── site.ts          # Nombre, rol, bio, email y enlaces
    │   ├── experience.ts    # Tandaflow, docencia y formación
    │   ├── projects.ts      # Proyectos principales y secundarios
    │   └── stack.ts         # Stack tecnológico por categoría
    ├── components/          # Secciones y piezas de UI (.astro)
    ├── layouts/
    │   └── BaseLayout.astro # <head>, SEO, JSON-LD e inicialización del tema
    ├── pages/
    │   ├── index.astro      # Página principal
    │   └── 404.astro
    └── styles/
        └── global.css       # Tailwind, tokens de color y utilidades propias
```

### Editar el contenido

Todo el texto vive en `src/data/`, separado del markup. Para agregar un proyecto, sumá un objeto a `featuredProjects` u `otherProjects` en `projects.ts`. La página se arma sola.

### Agregar capturas de un proyecto

Los proyectos con `media` muestran sus capturas en un marco simple (celular o pantalla). Una captura sin `src` no aparece en el sitio publicado; en `npm run dev` se ve un recuadro punteado que marca dónde va. Para agregarla:

1. Guardá la imagen en `public/projects/<id>/`, por ejemplo `public/projects/feed/panel.webp`.
2. Completá `src` en el `media` correspondiente de `projects.ts`:

   ```ts
   { frame: 'phone', label: 'Panel de administración', alt: '…', src: '/projects/feed/panel.webp' }
   ```

Proporciones recomendadas: **9:19** para `phone` y **16:9** para `display`, en formato WebP.

### Tema y colores

Los colores son tokens semánticos (`bg`, `surface`, `line`, `fg`, `muted`, `subtle`, `accent`) definidos en `src/styles/global.css` para `:root` (claro) y `.dark` (oscuro). Los componentes solo usan esos tokens (`text-muted`, `border-line`…), así que cambiar la paleta se hace en un solo lugar. El acento se reserva para el hover de los links.

## Deploy en Cloudflare Pages

| Configuración         | Valor           |
| --------------------- | --------------- |
| Framework preset      | Astro           |
| Build command         | `npm run build` |
| Build output directory| `dist`          |

Cloudflare Pages toma la versión de Node de `.node-version`. Si hiciera falta forzarla, definí la variable de entorno `NODE_VERSION=24`. El archivo `public/_headers` agrega headers de seguridad y caché inmutable para los assets con hash (`/_astro/*`), y `404.astro` genera la página de error que Pages sirve automáticamente.
