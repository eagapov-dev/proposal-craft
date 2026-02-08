# ProposalCraft

Open-source proposal management platform — an alternative to PandaDoc and Proposify. Create, send, and track business proposals with a modern UI.

## Tech Stack

- **Backend:** PHP 8.4, Laravel 12, PostgreSQL 16
- **Frontend:** React 19, TypeScript, Inertia.js, Tailwind CSS
- **Infrastructure:** Docker Compose (PostgreSQL, Redis, Minio S3)
- **Auth:** Laravel Breeze + Sanctum

## Features

- Proposal CRUD with drag-and-drop content blocks (text, pricing, images, signatures)
- Auto-calculated totals from pricing sections
- Status workflow: Draft → Sent → Viewed → Accepted / Declined / Expired
- Shareable public links for client viewing
- Template system (personal + public templates)
- Dashboard with search, status filtering, and pagination
- RESTful API with full authorization policies
- SSR support and dark mode

## Quick Start

### Prerequisites

- PHP 8.4, Composer
- Node.js 22, npm
- Docker 27+

### Setup

```bash
# Clone
git clone https://github.com/eagapov-dev/proposal-craft.git
cd proposal-craft

# Install dependencies
composer install
npm install --legacy-peer-deps

# Start infrastructure
docker compose up -d

# Configure environment
cp .env.example .env
php artisan key:generate

# Create test database
docker exec proposal-craft-postgres-1 psql -U proposalcraft -c "CREATE DATABASE proposalcraft_test;"

# Run migrations and seed
php artisan migrate:fresh --seed
```

### Run

```bash
# Development
php artisan serve
npm run dev

# Production build
npm run build
```

Open http://localhost:8000 and log in with `test@proposalcraft.dev` / `password`.

### Tests

```bash
php artisan test
```

## API

All endpoints require authentication via `auth:sanctum`.

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/proposals` | List proposals (filterable by `status`, `search`) |
| POST | `/api/proposals` | Create proposal |
| GET | `/api/proposals/{id}` | Show proposal |
| PUT | `/api/proposals/{id}` | Update proposal |
| DELETE | `/api/proposals/{id}` | Delete proposal |
| POST | `/api/proposals/{id}/send` | Mark as sent |
| POST | `/api/proposals/{id}/duplicate` | Duplicate proposal |
| GET | `/api/templates` | List accessible templates |
| POST | `/api/templates` | Create template |
| POST | `/api/templates/{id}/use` | Create proposal from template |

## Project Structure

```
app/
├── Enums/          # ProposalStatus
├── Http/
│   ├── Controllers/
│   │   └── Api/    # ProposalController, TemplateController
│   ├── Requests/   # Form validation
│   └── Resources/  # API resources
├── Models/         # User, Proposal, ProposalView, Template
└── Policies/       # Authorization

resources/js/
├── Components/     # StatusBadge, EmptyState, Pagination, etc.
├── Layouts/        # AppLayout (sidebar), GuestLayout
└── Pages/          # Dashboard, Auth, Profile
```

## License

MIT
