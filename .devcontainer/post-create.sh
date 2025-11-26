#!/bin/bash
set -e

echo "🚀 Setting up CanadaRecycle Dev Container..."

# Install server dependencies
echo "📦 Installing server dependencies..."
cd /workspace/server
yarn install --frozen-lockfile

# Install web dependencies
echo "📦 Installing web dependencies..."
cd /workspace/web
yarn install --frozen-lockfile

# Setup environment files if they don't exist
echo "⚙️  Setting up environment files..."

if [ ! -f /workspace/server/.env ]; then
  echo "Creating server .env from example..."
  cp /workspace/server/.env.example /workspace/server/.env 2>/dev/null || true
fi

if [ ! -f /workspace/web/.env ]; then
  echo "Creating web .env from example..."
  cp /workspace/web/.env.example /workspace/web/.env 2>/dev/null || true
fi

# Create necessary directories
echo "📁 Creating directories..."
mkdir -p /workspace/server/.tmp
mkdir -p /workspace/server/public/uploads
mkdir -p /workspace/web/dist

echo ""
echo "✅ Dev container setup complete!"
echo ""
echo "📝 Available commands:"
echo "  yarn dev           - Run both server and web in development mode"
echo "  yarn dev:server    - Run Strapi server only"
echo "  yarn dev:web       - Run Vite web dev server only"
echo "  yarn build:all     - Build both for production"
echo ""
echo "🎯 Access points:"
echo "  Strapi API:  http://localhost:1337"
echo "  Vite Dev:    http://localhost:5173"
echo "  Frontend:    http://localhost:3033"
echo ""
