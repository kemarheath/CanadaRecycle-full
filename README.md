# Canada Recycle

A full-stack application for electronics recycling in Canada, featuring a React frontend and Strapi CMS backend.

## Project Structure

```
├── web/          # React frontend (Vite + TypeScript)
├── server/       # Strapi CMS backend
└── docker-compose.yml
```

## Development

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Install Dependencies
```bash
npm run install:all
```

### Run Development Servers
```bash
npm run dev
```

This will start:
- Backend (Strapi): http://localhost:1337
- Frontend (Vite): http://localhost:5173

### Individual Services

**Server only:**
```bash
npm run dev:server
```

**Web only:**
```bash
npm run dev:web
```

## Production Build

### Build both services
```bash
npm run build
```

### Build individually
```bash
npm run build:server  # Build Strapi backend
npm run build:web     # Build React frontend
```

## Deployment

### Dokploy Deployment

This project is configured for Dokploy deployment. Dokploy will:
1. Clone the repository
2. Run `npm run build` to build both services
3. Start services with `npm start`

### Environment Variables

#### Server (.env in server/)
Required environment variables for Strapi backend - see `server/README.md`

#### Web
Frontend environment variables can be set in Dokploy or `.env` in web/

### Docker Compose

For local Docker deployment:

```bash
docker-compose up -d
```

Services:
- Web: http://localhost:80
- Server: http://localhost:1337

## Documentation

- [Server Documentation](./server/README.md)
- [Web Documentation](./web/README.md)
- [Strapi Setup Guide](./server/STRAPI_SETUP.md)
- [Strapi Permissions Setup](./web/STRAPI_PERMISSIONS_SETUP.md)

## License

MIT
# CanadaRecycle-full
