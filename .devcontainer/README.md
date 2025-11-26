# Dev Container Setup Guide

## Quick Start

### Option 1: VS Code Dev Containers (Recommended)

1. **Install the Dev Containers extension** in VS Code:
   - Search for "Dev Containers" by Microsoft in Extensions
   - Or install from: https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers

2. **Open workspace in container**:
   - Press `Ctrl+Shift+P` (or `Cmd+Shift+P` on Mac)
   - Type: "Dev Containers: Reopen in Container"
   - Wait for container to build and install dependencies (~2-3 minutes first time)

3. **Start development**:
   - Open VS Code terminal
   - Run: `yarn dev` (starts both Strapi and Vite)
   - Or run separately:
     - `yarn dev:server` (Strapi on http://localhost:1337)
     - `yarn dev:web` (Vite on http://localhost:5173)

### Option 2: Docker Compose Directly

```bash
cd .devcontainer
docker-compose up -d
docker-compose exec devcontainer bash
yarn dev
```

## What's Included

- ✅ Node.js 20 Alpine
- ✅ Pre-installed dependencies for both server and web
- ✅ SQLite database with persistence
- ✅ CORS configured for development
- ✅ VS Code extensions pre-configured:
  - TypeScript support
  - Prettier formatter
  - Tailwind CSS IntelliSense
  - ESLint
  - React extension pack

## Environment Variables

### Server (.env)
- `NODE_ENV=development`
- `DATABASE_CLIENT=sqlite`
- `CORS_ORIGINS=http://localhost:3033,http://localhost:5173,http://localhost:3000`

### Web (.env)
- `VITE_STRAPI_URL=http://localhost:1337`
- `VITE_GEMINI_API_KEY=your_key_here`

## Volumes & Persistence

- `node_modules_server`: Caches server dependencies
- `node_modules_web`: Caches web dependencies
- `strapi_tmp`: Persists SQLite database & temp files
- `strapi_cache`: Caches Strapi build files
- Workspace folder: Synced with your local code (hot reload)

## Port Forwarding

| Service | Port | URL |
|---------|------|-----|
| Strapi API | 1337 | http://localhost:1337 |
| Vite Dev | 5173 | http://localhost:5173 |
| Preview | 3000 | http://localhost:3000 |
| Nginx | 80 | http://localhost |

## Deployment

This dev container can be deployed as-is to production:

1. **Push to Git** (dev container config is version-controlled)
2. **Build on server**:
   ```bash
   docker-compose -f .devcontainer/docker-compose.yml build
   docker-compose -f .devcontainer/docker-compose.yml up -d
   ```

3. **For production**, adjust in `.devcontainer/docker-compose.yml`:
   - Set `NODE_ENV=production`
   - Update `CORS_ORIGINS` to production domains
   - Use production database (PostgreSQL instead of SQLite)
   - Add health checks and restart policies

## Common Commands

```bash
# Install dependencies
yarn install

# Development (both server & web)
yarn dev

# Build for production
yarn build

# Run production build
yarn start

# Access Strapi admin
# Navigate to http://localhost:1337/admin

# View logs
docker-compose logs -f devcontainer
```

## Troubleshooting

**Container won't start**:
```bash
docker-compose down -v
docker-compose up --build
```

**Port already in use**:
```bash
# Find what's using the port
lsof -i :1337
# Kill the process
kill -9 <PID>
```

**Dependencies not installing**:
```bash
docker-compose exec devcontainer yarn cache clean
docker-compose exec devcontainer yarn install --no-frozen-lockfile
```

## Next Steps

1. Commit `.devcontainer/` folder to Git
2. Team members can just open in Dev Container
3. For production, create a separate `docker-compose.prod.yml`
