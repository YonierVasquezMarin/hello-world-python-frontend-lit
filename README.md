# Asistente IA — Frontend (Lit)

## 🎯 Descripción

Interfaz web de chat con un asistente de IA (**Asistente IA**) que consume un único servicio REST. Es responsive (desktop 1440 y mobile 390), tipada con TypeScript estricto y construida con **Lit 3** (Web Components) + Vite.

Capturas de diseño (Penpot):

| Estado       | Desktop                                                  | Mobile                                                 |
| ------------ | -------------------------------------------------------- | ------------------------------------------------------ |
| Vacío        | ![Estado vacío desktop](design/desktop-estado-vacio.png) | ![Estado vacío mobile](design/mobile-estado-vacio.png) |
| Conversación | ![Conversación desktop](design/desktop-conversacion.png) | ![Conversación mobile](design/mobile-conversacion.png) |

## ⚙️ Requisitos

- Node.js ≥ 20 LTS
- npm

## 🚀 Puesta en marcha

```bash
npm install
npm run dev
```

La app queda en [http://localhost:5173](http://localhost:5173).

Build y preview de producción:

```bash
npm run build
npm run preview
```

## 🔐 Variables de entorno

| Variable            | Descripción                              |
| ------------------- | ---------------------------------------- |
| `VITE_API_BASE_URL` | Base URL del backend **sin** barra final |

- **Development** (`.env.development`): `http://127.0.0.1:5000`
- **Production** (`.env.production`): URL de Cloud Run del backend
- **Ejemplo** (`.env.example`): documenta ambas opciones

Para overrides locales (no versionados) usa `.env.development.local`.

## 📡 Contrato de la API

`POST {VITE_API_BASE_URL}/api/v1/chat` — `Content-Type: application/json`

**Request**

```json
{ "prompt": "¿Necesito VISA?", "sessionId": "a6dab371-6958-4308-8826-eeba42a9f29b" }
```

- `sessionId` es **opcional**: se **omite** en la primera llamada; en las siguientes se envía el valor que devolvió el backend.
- No enviar `null` ni string vacío: si no hay sesión, se omite la clave.

**Response 200**

```json
{
  "reply": "Depende de tu nacionalidad:\n\n* **Si eres ciudadano de la UE:** **No necesitas visa**...",
  "sessionId": "a6dab371-6958-4308-8826-eeba42a9f29b"
}
```

`reply` es Markdown (negritas, listas, saltos de línea).

## 🌐 CORS y proxy en desarrollo

El backend Flask local (`127.0.0.1:5000`) puede no tener CORS habilitado para `http://localhost:5173`.

Opciones:

1. Habilitar `flask-cors` en el backend.
2. Usar el **proxy de Vite**: deja `VITE_API_BASE_URL=` (vacío) en un `.env.development.local`. Las peticiones irán a `/api/...` y Vite las reenvía a `http://127.0.0.1:5000` (`changeOrigin: true`).

## 🏗️ Arquitectura

Estructura **feature-based** centrada en `src/features/chat`:

```
src/
├─ app/                 # <hwpf-app> + error boundary global
├─ config/              # env tipado
├─ features/chat/
│  ├─ api/              # cliente REST
│  ├─ components/       # Web Components del chat (prefijo hwpf-)
│  ├─ controllers/      # ChatController, AutoScrollController (ReactiveController)
│  ├─ lib/              # sessionStorage, markdown
│  └─ types/
├─ shared/              # http, id, tokens CSS, hwpf-button, iconos SVG
└─ test/                # setup de Vitest (happy-dom)
```

Decisiones:

- **Web Components con Lit 3** y estilos encapsulados en shadow DOM; sin frameworks de UI ni Tailwind.
- **Controladores reactivos** (`ReactiveController`) en lugar de hooks: `ChatController` y `AutoScrollController` gestionan el estado y llaman a `host.requestUpdate()`.
- **Design tokens globales** en `:root` (`src/shared/styles/tokens.css`): atraviesan el shadow DOM vía `var(--token)`.
- **`sessionStorage`** solo guarda `sessionId` (`hwpf.sessionId`); los mensajes **no** se persisten (el backend no ofrece historial). Al recargar, la UI vuelve al estado vacío pero el contexto del backend continúa si el `sessionId` sigue presente.
- Markdown seguro con `marked` + `DOMPurify` (se pinta con `unsafeHTML` **solo tras sanitizar**).

## ✅ Scripts de calidad

| Script                            | Descripción                        |
| --------------------------------- | ---------------------------------- |
| `npm run lint` / `lint:fix`       | ESLint                             |
| `npm run format` / `format:check` | Prettier                           |
| `npm run typecheck`               | TypeScript (`tsc -b --noEmit`)     |
| `npm test` / `test:watch`         | Vitest + happy-dom (sin navegador) |
| `npm run test:coverage`           | Vitest con cobertura               |
| `npm run build`                   | Build de producción                |
| `npm run preview`                 | Preview del build                  |

## ☁️ Despliegue en Cloud Run

### Despliegue continuo (recomendado)

Cada push a `master` dispara el trigger de Cloud Build `deploy-hello-world-python-frontend` en `europe-west1` (vía Developer Connect). El trigger ejecuta `cloudbuild.yaml`, que:

1. Construye la imagen Docker con el `Dockerfile` del repo (tags `$COMMIT_SHA` y `latest`).
2. La publica en Artifact Registry (`europe-west1-docker.pkg.dev/hello-world-python-service/cloud-run-source-deploy/hello-world-python-frontend`).
3. Despliega el servicio Cloud Run `hello-world-python-frontend` con esa imagen (`--port 8080`, `--allow-unauthenticated`).

`VITE_API_BASE_URL` se toma de `.env.production` en tiempo de **build** de la imagen (no hace falta variable de entorno en runtime).

### Despliegue manual (alternativa)

Sin trigger, desde el código fuente local:

```bash
gcloud run deploy hello-world-python-frontend --source . --region europe-west1 --project hello-world-python-service --allow-unauthenticated --port 8080
```

`gcloud run deploy --source` usa el mismo `Dockerfile` (build con Node 22 + serve con nginx en el puerto **8080**).

**CORS del backend:** el origen del frontend en Cloud Run debe estar permitido en el backend (p. ej. `https://hello-world-python-frontend-….europe-west1.run.app`). Si las peticiones fallan en el navegador con error de CORS, revisa la configuración CORS del servicio Flask.

## ⚠️ Limitaciones conocidas

- Sin historial persistente de mensajes en el cliente (solo `sessionId`).
- Me gusta / No me gusta: solo estado visual local (no hay endpoint de feedback).
- **Regenerar** reenvía el último prompt del usuario al backend.
