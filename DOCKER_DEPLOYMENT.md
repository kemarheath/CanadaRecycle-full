# Docker Deployment Guide

## Prerequisites

- Docker and Docker Compose installed on your server
- Ports 80 and 1337 available

## Quick Start

### 1. Clone the repository
```bash
git clone <your-repo-url> canada-recycle
cd canada-recycle
```

### 2. Configure Environment Variables

**Server Configuration:**
```bash
cd server
cp .env.example .env
```

Edit `server/.env` and generate secure random keys:
```bash
# Generate secure keys (Linux/Mac)
openssl rand -base64 32  # Run this for each secret

# Or use Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

Update these values in `server/.env`:
```env
HOST=0.0.0.0
PORT=1337
APP_KEYS="<generated-key-1>,<generated-key-2>,<generated-key-3>,<generated-key-4>"
API_TOKEN_SALT=<generated-key>
ADMIN_JWT_SECRET=<generated-key>
TRANSFER_TOKEN_SALT=<generated-key>
JWT_SECRET=<generated-key>
```

**Web Configuration (Optional):**
```bash
cd ../web
cp .env.example .env
```

Edit `web/.env` if you want Gemini AI features:
```env
VITE_STRAPI_URL=http://your-server-domain:1337
VITE_GEMINI_API_KEY=your_gemini_api_key
```

> **Note:** For production, update `VITE_STRAPI_URL` to your actual domain.

### 3. Build and Start Services

```bash
# From the root directory
docker-compose up -d
```

This will:
- Build both frontend and backend images
- Start the containers in detached mode
- Web will be available on port 80
- API will be available on port 1337

### 4. Access the Application

- **Frontend:** http://your-server-ip
- **Strapi Admin:** http://your-server-ip:1337/admin

### 5. First Time Setup

1. Access Strapi admin panel: `http://your-server-ip:1337/admin`
2. Create your admin account
3. Configure permissions (see `web/STRAPI_PERMISSIONS_SETUP.md`)
4. Add initial data (dropoff locations, impact stories)

## Management Commands

### View Logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f server
docker-compose logs -f web
```

### Restart Services
```bash
docker-compose restart
```

### Stop Services
```bash
docker-compose down
```

### Stop and Remove Volumes (WARNING: Deletes data)
```bash
docker-compose down -v
```

### Rebuild After Code Changes
```bash
docker-compose up -d --build
```

## Production Considerations

### 1. Reverse Proxy (Recommended)
Use nginx or Traefik as a reverse proxy:
- Handle SSL/TLS certificates
- Route traffic to correct services
- Add security headers

Example nginx config:
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:80;
    }

    location /api {
        proxy_pass http://localhost:1337;
    }

    location /admin {
        proxy_pass http://localhost:1337;
    }
}
```

### 2. Database
The default setup uses SQLite. For production, consider PostgreSQL:

Add to `docker-compose.yml`:
```yaml
services:
  database:
    image: postgres:15-alpine
    environment:
      POSTGRES_DB: strapi
      POSTGRES_USER: strapi
      POSTGRES_PASSWORD: strapi_password
    volumes:
      - db-data:/var/lib/postgresql/data
    networks:
      - canada-recycle

volumes:
  db-data:
```

Update `server/config/database.ts` for PostgreSQL connection.

### 3. Environment Variables
Update `web/.env` for production:
```env
VITE_STRAPI_URL=https://api.yourdomain.com
```

Rebuild web container after changes:
```bash
docker-compose up -d --build web
```

### 4. Security Checklist
- ✅ Generate unique APP_KEYS and secrets
- ✅ Use HTTPS (SSL/TLS certificates)
- ✅ Configure firewall rules
- ✅ Regular backups of `/server/.tmp` and `/server/public/uploads`
- ✅ Keep Docker images updated
- ✅ Set strong admin password

### 5. Backups

**Backup data:**
```bash
# Backup database and uploads
tar -czf backup-$(date +%Y%m%d).tar.gz server/.tmp server/public/uploads
```

**Restore:**
```bash
tar -xzf backup-YYYYMMDD.tar.gz
docker-compose restart
```

## Troubleshooting

### Web can't connect to API
- Check `VITE_STRAPI_URL` in web container build args
- Verify CORS settings in `server/config/middlewares.ts`
- Check network connectivity between containers

### Permissions issues
```bash
# Fix file permissions
sudo chown -R 1000:1000 server/.tmp server/public/uploads
```

### Container won't start
```bash
# Check logs
docker-compose logs server
docker-compose logs web

# Check container status
docker-compose ps
```

### Reset everything
```bash
docker-compose down -v
docker system prune -a
# Then rebuild from step 3
```

## Monitoring

### Health Checks
Both services have health checks configured:
```bash
docker-compose ps
```

Healthy services show `(healthy)` status.

### Resource Usage
```bash
docker stats
```

## Updates

To update the application:
```bash
git pull
docker-compose down
docker-compose up -d --build
```

## Support

For issues, check:
- Application logs: `docker-compose logs`
- [README.md](./README.md)
- [Server Setup](./server/STRAPI_SETUP.md)
- [Permissions Setup](./web/STRAPI_PERMISSIONS_SETUP.md)
