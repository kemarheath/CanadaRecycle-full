#!/bin/bash

# Quick deployment test script
set -e

echo "Testing Docker setup..."
echo ""

# Check Docker
if ! docker --version &> /dev/null; then
    echo "❌ Docker not found"
    exit 1
fi

echo "✅ Docker found: $(docker --version)"

# Check Docker Compose
if docker compose version &> /dev/null; then
    echo "✅ Docker Compose found: $(docker compose version)"
else
    echo "❌ Docker Compose not found"
    exit 1
fi

echo ""
echo "Building containers (this may take 5-10 minutes)..."
echo ""

# Build
docker compose build

echo ""
echo "✅ Build successful!"
echo ""
echo "To start containers:"
echo "  docker compose up -d"
echo ""
echo "To view logs:"
echo "  docker compose logs -f"
echo ""
