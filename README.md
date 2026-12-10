# Asistente IA — Frontend (Lit)

Interfaz web de chat con un asistente de IA (**Asistente IA**) construida con **Lit 3 + TypeScript + Vite**.

> Scaffold Fase 1. La documentación completa se completa en la Fase 4.

## Requisitos

- Node.js ≥ 20 LTS
- npm

## Puesta en marcha

```bash
npm install
npm run dev
```

La app queda en [http://localhost:5173](http://localhost:5173).

## Scripts

| Script                 | Descripción            |
| ---------------------- | ---------------------- |
| `npm run dev`          | Servidor de desarrollo |
| `npm run build`        | Build de producción    |
| `npm run preview`      | Preview del build      |
| `npm run lint`         | ESLint                 |
| `npm run format`       | Prettier (write)       |
| `npm run format:check` | Prettier (check)       |
| `npm run typecheck`    | TypeScript (`tsc -b`)  |
| `npm run test`         | Vitest (happy-dom)     |

## Variables de entorno

| Variable            | Descripción                              |
| ------------------- | ---------------------------------------- |
| `VITE_API_BASE_URL` | Base URL del backend **sin** barra final |

- **Development** (`.env.development`): `http://127.0.0.1:5000`
- **Production** (`.env.production`): URL de Cloud Run del backend
