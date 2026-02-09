# ProposalCraft

Open-source proposal management platform — an alternative to PandaDoc and Proposify. Create, send, and track business proposals with a modern UI.

## Tech Stack

- **Backend:** PHP 8.4, Laravel 12, PostgreSQL 16
- **Frontend:** React 19, TypeScript, Inertia.js, Tailwind CSS
- **Infrastructure:** Docker Compose (PostgreSQL, Redis, Minio S3)
- **Auth:** Laravel Breeze + Sanctum

## Features

- **Proposals:** CRUD with drag-and-drop content blocks (text, pricing tables, dividers)
  - Auto-calculated totals from pricing sections
  - Status workflow: Draft → Sent → Viewed → Accepted / Declined / Expired
  - Shareable public links for client viewing and interaction
  - Client can accept/decline proposals via public link
  - View tracking with IP and user agent

- **Projects:** Organize proposals into projects
  - Color-coded project cards
  - Client information and descriptions
  - Project status: Active / Completed / Archived
  - Filter proposals by project on dashboard
  - Project statistics (total proposals, total value, accepted count)

- **Templates:** Reusable proposal templates
  - Personal and public templates
  - Create proposals from templates with one click
  - Full content editor with same blocks as proposals
  - Share templates with team via public flag

- **Dashboard:** Search, filter by status/project, pagination
- **RESTful API** with full authorization policies
- **SSR support** with Inertia.js and dark mode throughout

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

All endpoints require authentication via `auth:sanctum`. API routes use `api.*` naming.

**Proposals**
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/proposals` | List proposals (filterable by `status`, `search`) |
| POST | `/api/proposals` | Create proposal |
| GET | `/api/proposals/{id}` | Show proposal |
| PUT | `/api/proposals/{id}` | Update proposal |
| DELETE | `/api/proposals/{id}` | Delete proposal |
| POST | `/api/proposals/{id}/send` | Mark as sent |
| POST | `/api/proposals/{id}/duplicate` | Duplicate proposal |

**Projects**
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/projects` | List projects (filterable by `status`, `search`) |
| POST | `/api/projects` | Create project |
| GET | `/api/projects/{id}` | Show project |
| PUT | `/api/projects/{id}` | Update project |
| DELETE | `/api/projects/{id}` | Delete project |

**Templates**
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/templates` | List accessible templates (personal + public) |
| POST | `/api/templates` | Create template |
| POST | `/api/templates/{id}/use` | Create proposal from template |

## Project Structure

```
app/
├── Enums/          # ProposalStatus, ProjectStatus
├── Http/
│   ├── Controllers/
│   │   ├── Api/    # ProposalController, ProjectController, TemplateController
│   │   ├── DashboardController.php
│   │   ├── ProjectController.php
│   │   ├── TemplateController.php
│   │   ├── ProposalFormController.php
│   │   └── PublicProposalController.php
│   ├── Requests/   # Form validation (Store/Update for Proposals, Projects, Templates)
│   └── Resources/  # API resources
├── Models/         # User, Proposal, Project, Template, ProposalView
└── Policies/       # ProposalPolicy, ProjectPolicy, TemplatePolicy

resources/js/
├── Components/     # StatusBadge, EmptyState, Pagination, etc.
├── Layouts/        # AppLayout (sidebar with navigation), GuestLayout
└── Pages/
    ├── Dashboard.tsx
    ├── ProposalForm.tsx
    ├── ProposalView.tsx
    ├── Projects/   # Index, Form, Show
    ├── Templates/  # Index, Form, Show
    ├── Auth/       # Login, Register, etc.
    └── Profile/    # Edit
```

## License

MIT
