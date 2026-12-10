# Build stage — Vite embeds VITE_API_BASE_URL from .env.production at build time
FROM node:22-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Runtime — static SPA on nginx (Cloud Run expects PORT 8080)
FROM nginx:alpine

COPY nginx.conf /etc/nginx/nginx.conf
COPY --from=build /app/dist /app/dist

EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]
