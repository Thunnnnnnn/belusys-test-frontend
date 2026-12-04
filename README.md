# Belusys frontend

Next.js App Router starter using TypeScript, Ant Design, and Tailwind CSS.

## Requirements

- Node.js 20.9 or newer
- npm

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — start the development server
- `npm run build` — create a production build
- `npm start` — serve the production build
- `npm run lint` — run ESLint
- `npm run typecheck` — run the TypeScript compiler

Ant Design's `AntdRegistry` is configured in `app/layout.tsx` to support
server-side style rendering with the App Router.

Tailwind CSS utilities are available in application components. Tailwind's
Preflight reset is intentionally disabled to preserve Ant Design and existing
global styles.
