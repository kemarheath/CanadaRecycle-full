FROM node:20-alpine AS builder

WORKDIR /app

# Install build dependencies for native modules (better-sqlite3)
RUN apk add --no-cache python3 make g++

# Copy package files
COPY package.json yarn.lock ./

# Install dependencies
RUN yarn install --frozen-lockfile

# Copy application files
COPY . .

# Set environment to production
ENV NODE_ENV=production

# Build the application
RUN yarn build

# Production stage
FROM node:20-alpine

WORKDIR /app

# Copy package files
COPY package.json yarn.lock ./

# Copy .env file for Strapi configuration
COPY .env ./

# Copy built application from builder (dist includes compiled server/admin)
COPY --from=builder /app/dist ./dist
# Provide compiled config at root where Strapi expects it
RUN cp -r ./dist/config ./config
COPY --from=builder /app/public ./public
COPY --from=builder /app/database ./database
# Copy node_modules from builder (includes dependencies)
COPY --from=builder /app/node_modules ./node_modules

# Create uploads directory
RUN mkdir -p /app/public/uploads

# Expose Strapi port
EXPOSE 1337

# Set environment variable for production
ENV NODE_ENV=production

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://localhost:1337/_health || exit 1

# Start the application
CMD ["node", "./node_modules/.bin/strapi", "start"]
