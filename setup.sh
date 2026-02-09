#!/bin/bash

set -e

echo "🚀 ProposalCraft Setup Script"
echo "=============================="
echo ""

# Check if .env exists
if [ -f .env ]; then
    echo "✅ .env file already exists"
else
    echo "📝 Creating .env file from .env.example..."
    cp .env.example .env
    echo "✅ .env file created"
fi

# Check if APP_KEY is set
if grep -q "APP_KEY=$" .env; then
    echo "🔑 Generating application key..."
    php artisan key:generate
    echo "✅ Application key generated"
else
    echo "✅ Application key already set"
fi

# Install Composer dependencies
if [ -d "vendor" ]; then
    echo "✅ Composer dependencies already installed"
else
    echo "📦 Installing Composer dependencies..."
    composer install
    echo "✅ Composer dependencies installed"
fi

# Install NPM dependencies
if [ -d "node_modules" ]; then
    echo "✅ NPM dependencies already installed"
else
    echo "📦 Installing NPM dependencies..."
    npm install --legacy-peer-deps
    echo "✅ NPM dependencies installed"
fi

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker and try again."
    exit 1
fi

# Start Docker containers
echo "🐳 Starting Docker containers..."
docker compose up -d
echo "✅ Docker containers started"

# Wait for PostgreSQL to be ready
echo "⏳ Waiting for PostgreSQL to be ready..."
until docker exec proposal-craft-postgres-1 pg_isready -U proposalcraft > /dev/null 2>&1; do
    sleep 1
done
echo "✅ PostgreSQL is ready"

# Create test database
echo "🗄️  Creating test database..."
docker exec proposal-craft-postgres-1 psql -U proposalcraft -c "CREATE DATABASE proposalcraft_test;" 2>/dev/null || echo "✅ Test database already exists"

# Run migrations
echo "📊 Running migrations..."
php artisan migrate:fresh --seed --force
echo "✅ Migrations completed"

echo ""
echo "✨ Setup complete!"
echo ""
echo "To start development servers:"
echo "  Terminal 1: php artisan serve"
echo "  Terminal 2: npm run dev"
echo ""
echo "Then visit: http://localhost:8000"
echo "Login with: test@proposalcraft.dev / password"
echo ""
