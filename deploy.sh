#!/bin/bash

# Canada Recycle - Docker Deployment Script

set -e

echo "======================================"
echo "Canada Recycle - Docker Deployment"
echo "======================================"
echo ""

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Error: Docker is not installed"
    echo "Please install Docker: https://docs.docker.com/get-docker/"
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null && ! docker compose version &> /dev/null; then
    echo "❌ Error: Docker Compose is not installed"
    echo "Please install Docker Compose: https://docs.docker.com/compose/install/"
    exit 1
fi

echo "✅ Docker and Docker Compose are installed"
echo ""

# Check if server/.env exists
if [ ! -f "server/.env" ]; then
    echo "⚠️  Warning: server/.env not found"
    echo "Creating from server/.env.example..."
    cp server/.env.example server/.env
    echo "⚠️  IMPORTANT: Edit server/.env and set secure random values for:"
    echo "   - APP_KEYS"
    echo "   - API_TOKEN_SALT"
    echo "   - ADMIN_JWT_SECRET"
    echo "   - TRANSFER_TOKEN_SALT"
    echo "   - JWT_SECRET"
    echo ""
    echo "Generate secure keys with:"
    echo "   openssl rand -base64 32"
    echo ""
    read -p "Press Enter after updating server/.env to continue..."
fi

# Check if root .env exists for docker-compose variables
if [ ! -f ".env" ]; then
    echo "📝 Creating .env from .env.example..."
    cp .env.example .env
    echo "✅ Created .env file"
    echo ""
fi

# Ask user which compose file to use
echo "Select deployment mode:"
echo "1) Development (docker-compose.yml)"
echo "2) Production (docker-compose.prod.yml)"
read -p "Enter choice [1-2]: " choice

COMPOSE_FILE="docker-compose.yml"
if [ "$choice" == "2" ]; then
    COMPOSE_FILE="docker-compose.prod.yml"
    echo ""
    echo "⚠️  Production mode selected"
    echo "Make sure to update .env with your production VITE_STRAPI_URL"
    read -p "Press Enter to continue..."
fi

echo ""
echo "Using: $COMPOSE_FILE"
echo ""

# Ask to build or start
echo "What would you like to do?"
echo "1) Build and start containers"
echo "2) Start existing containers"
echo "3) Stop containers"
echo "4) View logs"
echo "5) Clean up (remove containers and volumes)"
read -p "Enter choice [1-5]: " action

case $action in
    1)
        echo ""
        echo "🔨 Building and starting containers..."
        docker-compose -f $COMPOSE_FILE up -d --build
        echo ""
        echo "✅ Containers started successfully!"
        echo ""
        echo "Access the application:"
        echo "  Frontend: http://localhost"
        echo "  Strapi Admin: http://localhost:1337/admin"
        echo ""
        echo "View logs with: docker-compose logs -f"
        ;;
    2)
        echo ""
        echo "🚀 Starting containers..."
        docker-compose -f $COMPOSE_FILE up -d
        echo ""
        echo "✅ Containers started!"
        ;;
    3)
        echo ""
        echo "🛑 Stopping containers..."
        docker-compose -f $COMPOSE_FILE down
        echo "✅ Containers stopped"
        ;;
    4)
        echo ""
        echo "📋 Showing logs (Ctrl+C to exit)..."
        docker-compose -f $COMPOSE_FILE logs -f
        ;;
    5)
        echo ""
        echo "⚠️  WARNING: This will remove all containers and data!"
        read -p "Are you sure? [y/N]: " confirm
        if [ "$confirm" == "y" ] || [ "$confirm" == "Y" ]; then
            docker-compose -f $COMPOSE_FILE down -v
            echo "✅ Cleanup complete"
        else
            echo "❌ Cancelled"
        fi
        ;;
    *)
        echo "Invalid choice"
        exit 1
        ;;
esac

echo ""
echo "======================================"
echo "Done!"
echo "======================================"
