# ProposalCraft - Usage Guide

## Quick Start

### 1. Setup (First Time Only)

Run the automated setup script:

```bash
./setup.sh
```

This will:
- Copy `.env.example` to `.env`
- Generate application key
- Install Composer and NPM dependencies
- Start Docker containers (PostgreSQL, Redis, MinIO)
- Create test database
- Run migrations and seeders

### 2. Start Development Servers

Open two terminal windows:

**Terminal 1 - Laravel:**
```bash
php artisan serve
```

**Terminal 2 - Vite:**
```bash
npm run dev
```

### 3. Access the Application

- **URL**: http://localhost:8000
- **Email**: test@proposalcraft.dev
- **Password**: password

---

## Creating Your First Proposal

### Step 1: Navigate to Dashboard

After logging in, you'll see the Dashboard with a list of sample proposals.

### Step 2: Create New Proposal

1. Click the **"New Proposal"** button (purple button in top right)
2. Fill in the basic information:
   - **Title**: e.g., "Website Redesign Proposal"
   - **Client Name**: e.g., "Acme Corp"
   - **Client Email**: e.g., "contact@acmecorp.com"

### Step 3: Add Content Blocks

Click the buttons to add different content types:

**Add Text Block:**
- Click "+ Text" button
- Enter your proposal description or introduction
- You can add multiple text blocks

**Add Pricing Table:**
- Click "+ Pricing" button
- Click "+ Add Item" to add pricing rows
- For each item, enter:
  - Item name (e.g., "UI Design")
  - Quantity (e.g., "40" hours)
  - Price (e.g., "150" per hour)
- Total is calculated automatically

**Add Divider:**
- Click "+ Divider" to add a visual separator between sections

### Step 4: Save Proposal

Click **"Create Proposal"** button at the bottom.

---

## Sending Proposals to Clients

### Option 1: Send via Dashboard

1. Go to Dashboard
2. Find your proposal in the list
3. If status is "Draft", click the **send icon** (paper plane)
4. Confirm sending
5. Status changes to "Sent"

### Option 2: Copy Public Link

1. Go to Dashboard
2. Click the **share icon** (three dots connected)
3. Public link is copied to clipboard
4. Share this link with your client via email or messaging

**Public URL format:** `http://localhost:8000/p/{unique-token}`

---

## What Clients See

When a client opens the public link:

1. **Beautiful Proposal View**
   - Professional layout
   - Your company branding (if configured)
   - All content blocks displayed nicely
   - Pricing table with totals

2. **Interactive Actions**
   - **Accept Proposal** button (green)
   - **Decline** button (gray)

3. **Automatic Tracking**
   - When client opens link: Status → "Viewed"
   - When client accepts: Status → "Accepted"
   - When client declines: Status → "Declined"

---

## Dashboard Features

### Search & Filter

**Search:**
- Type in the search box to find proposals by title or client name
- Press Enter or click away to search

**Filter by Status:**
- Use the dropdown to filter:
  - All Statuses
  - Draft
  - Sent
  - Viewed
  - Accepted
  - Declined
  - Expired

### Quick Actions

For each proposal, you can:

1. **Edit** - Click the proposal title
2. **Send** - Click send icon (only for drafts)
3. **Copy Link** - Click share icon
4. **Duplicate** - Click copy icon
5. **Delete** - Click trash icon

### Status Badges

Color-coded badges show proposal status:
- **Gray** - Draft
- **Blue** - Sent
- **Yellow** - Viewed
- **Green** - Accepted
- **Red** - Declined
- **Orange** - Expired

---

## Using Templates

### Create a Template

1. Create a proposal with your standard content
2. Via API: `POST /api/templates`
   ```json
   {
     "name": "Standard Web Project",
     "description": "Template for web development projects",
     "content": [...],
     "settings": {...},
     "is_public": false
   }
   ```

### Create Proposal from Template

Via API: `POST /api/templates/{id}/use`

```json
{
  "client_name": "New Client Name"
}
```

This creates a new proposal with the template's content.

---

## API Usage

All API endpoints require authentication via Sanctum.

### Authentication

```bash
# Login to get session cookie
curl -X POST http://localhost:8000/login \
  -H "Content-Type: application/json" \
  -d '{"email": "test@proposalcraft.dev", "password": "password"}'
```

### List Proposals

```bash
curl http://localhost:8000/api/proposals \
  -H "Accept: application/json" \
  --cookie-jar cookies.txt
```

**Query parameters:**
- `status` - Filter by status (draft, sent, viewed, etc.)
- `search` - Search by title or client name
- `page` - Page number for pagination

### Create Proposal

```bash
curl -X POST http://localhost:8000/api/proposals \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  --cookie cookies.txt \
  -d '{
    "title": "My Proposal",
    "client_name": "Client Corp",
    "client_email": "client@example.com",
    "content": [
      {
        "type": "text",
        "body": "This is a proposal for..."
      },
      {
        "type": "pricing",
        "items": [
          {
            "name": "Service",
            "description": "Description",
            "quantity": 1,
            "price": 1000
          }
        ]
      }
    ]
  }'
```

### Update Proposal

```bash
curl -X PUT http://localhost:8000/api/proposals/{id} \
  -H "Content-Type: application/json" \
  --cookie cookies.txt \
  -d '{"title": "Updated Title"}'
```

### Send Proposal

```bash
curl -X POST http://localhost:8000/api/proposals/{id}/send \
  --cookie cookies.txt
```

### Duplicate Proposal

```bash
curl -X POST http://localhost:8000/api/proposals/{id}/duplicate \
  --cookie cookies.txt
```

---

## Testing

### Run All Tests

```bash
php artisan test
```

### Run Specific Test Suite

```bash
php artisan test --filter ProposalTest
php artisan test --filter TemplateTest
php artisan test --filter PublicProposalTest
```

### Test Coverage

Currently: **45 tests, all passing**

---

## Development Tips

### Database Management

**Reset database with fresh data:**
```bash
php artisan migrate:fresh --seed
```

**Run migrations only:**
```bash
php artisan migrate
```

**Rollback last migration:**
```bash
php artisan migrate:rollback
```

### Clear Cache

```bash
php artisan cache:clear
php artisan config:clear
php artisan route:clear
php artisan view:clear
```

### Tinker (Laravel REPL)

```bash
php artisan tinker
```

Example commands in tinker:
```php
// Create a proposal
$user = User::first();
$proposal = $user->proposals()->create([
    'title' => 'Test',
    'content' => [],
]);

// List all proposals
Proposal::all();

// Get public URL
$proposal->getPublicUrl();
```

### View Logs

```bash
tail -f storage/logs/laravel.log
```

---

## Docker Management

### View Container Status

```bash
docker compose ps
```

### View Logs

```bash
# All containers
docker compose logs -f

# Specific container
docker compose logs -f postgres
```

### Stop Containers

```bash
docker compose down
```

### Restart Containers

```bash
docker compose restart
```

### Access PostgreSQL

```bash
docker exec -it proposal-craft-postgres-1 psql -U proposalcraft
```

### Access MinIO Console

Open http://localhost:9001 in browser:
- **Username**: proposalcraft
- **Password**: secret123

---

## Troubleshooting

### Port Already in Use

If port 5433, 6379, or 9000 is already in use:

1. Edit `docker-compose.yml`
2. Change the port mapping (e.g., `5434:5432`)
3. Update `.env` file with new port
4. Restart containers

### Vite Not Starting

```bash
# Clear NPM cache
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

### Tests Failing

```bash
# Ensure test database exists
docker exec proposal-craft-postgres-1 psql -U proposalcraft -c "CREATE DATABASE proposalcraft_test;"

# Clear test cache
php artisan config:clear --env=testing
```

### Migration Errors

```bash
# Reset database
php artisan migrate:fresh --seed

# Check connection
php artisan migrate:status
```

---

## Production Deployment

See `IMPLEMENTATION.md` for detailed production deployment instructions.

Quick checklist:
- [ ] Set `APP_ENV=production` in `.env`
- [ ] Set `APP_DEBUG=false`
- [ ] Configure production database
- [ ] Set up S3 for file storage
- [ ] Run `npm run build`
- [ ] Run `php artisan config:cache`
- [ ] Set up queue worker
- [ ] Configure backups
- [ ] Set up monitoring
- [ ] Configure SSL/HTTPS

---

## Support & Resources

- **Documentation**: See `README.md` and `IMPLEMENTATION.md`
- **API Reference**: See API section above
- **Laravel Docs**: https://laravel.com/docs
- **Inertia.js Docs**: https://inertiajs.com
- **React Docs**: https://react.dev

---

## License

MIT License - See LICENSE file for details
