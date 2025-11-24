# Multi-stage Dockerfile for both frontend and backend
# This can be used if Dokploy needs a single Dockerfile

FROM node:18-alpine AS base

# Build Server (Strapi)
FROM base AS server-build
WORKDIR /app/server
COPY server/package*.json ./
RUN npm ci
COPY server/ ./
RUN npm run build

# Build Web (React)
FROM base AS web-build
WORKDIR /app/web
COPY web/package*.json ./
RUN npm ci
COPY web/ ./
RUN npm run build

# Production Server
FROM base AS server-production
WORKDIR /app/server
COPY --from=server-build /app/server ./
ENV NODE_ENV=production
EXPOSE 1337
CMD ["npm", "run", "start"]

# Production Web (nginx)
FROM nginx:alpine AS web-production
COPY --from=web-build /app/web/dist /usr/share/nginx/html
COPY web/nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
