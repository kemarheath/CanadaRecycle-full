FROM node:20-alpine

WORKDIR /workspace

# Install additional tools
RUN apk add --no-cache \
  git \
  curl \
  bash \
  postgresql-client \
  sqlite

# Install pnpm/yarn globally (for monorepo management)
RUN npm install -g yarn pnpm

# Create non-root user
RUN addgroup -g 1001 -S nodejs && \
    adduser -S node -u 1001

# Switch to node user
USER node

CMD ["sleep", "infinity"]
