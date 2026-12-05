# --- Stage 1: Build Application ---
FROM node:22.12.0 AS build
WORKDIR /app

# Install dependencies based on lockfile for stability
COPY package.json package-lock.json ./
RUN npm ci

# Copy source and build the project
COPY . .
ARG configuration="infra"
RUN npm run build -- --configuration=${configuration} --base-href=/

# --- Stage 2: SSR Server (Node.js Runtime) ---
FROM node:22.12.0-slim AS ssr
WORKDIR /app

# Copy only the necessary build artifacts for the server
COPY --from=build /app/dist/frontend ./dist/frontend
COPY package.json package-lock.json ./

# Install only production dependencies to keep the image small
RUN npm ci --omit=dev

EXPOSE 4000
CMD ["node", "dist/frontend/server/server.mjs"]

# --- Stage 3: Web Server (Nginx Runtime) ---
FROM nginx:alpine AS nginx

# Copy static browser files to the standard Nginx path
COPY --from=build /app/dist/frontend/browser /usr/share/nginx/html

# Copy your updated default.conf with English comments and resolver
COPY nginx/default.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
