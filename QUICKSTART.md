# AgencyFlow - Quick Start Guide

## Fresh Download Setup

From a terminal opened in the downloaded project folder:

```powershell
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd agencyflow
python -m venv venv_fresh
.\venv_fresh\Scripts\Activate.ps1
python -m pip install django djangorestframework django-cors-headers
python backend/manage.py migrate
python backend/manage.py populate_sample_data
cd frontend
npm install
cd ..
```

If PowerShell blocks activation, run backend commands with
`venv_fresh\Scripts\python.exe` instead.

## Start Backend (Django)

```bash
# Navigate to backend
cd backend

# Activate virtual environment
# Activate from the project root before entering backend:
# ..\venv_fresh\Scripts\Activate.ps1

# Start Django development server
python manage.py runserver
```

The Django API will be available at: **http://127.0.0.1:8000/api/**

You can test the API directly by visiting:
- View all clients: http://127.0.0.1:8000/api/clients/
- API documentation: http://127.0.0.1:8000/api/

## Start Frontend (React)

In a **new terminal window**:

```bash
# Navigate to frontend
cd frontend

# Install dependencies (first time only)
npm install

# Start development server
npm run dev
```

The React app will be available at: **http://localhost:5173**

## Recommended Demo Flow

1. **Open Dashboard** - Show the overview with 6 sample clients
2. **Click on a client** (e.g., "ABC Dental") - Show onboarding checklist
3. **Check off some tasks** - Watch progress bar update in real-time
4. **Generate reminder** - Show how the system creates personalized follow-ups
5. **Add new client** - Demonstrate automatic task creation
6. **View Clients page** - Show sorting and filtering

## Important URLs

### Backend (Django)
- Main API: http://127.0.0.1:8000/api/
- Admin panel: http://127.0.0.1:8000/admin/
- Clients API: http://127.0.0.1:8000/api/clients/
- Tasks API: http://127.0.0.1:8000/api/tasks/

### Frontend (React)
- Home: http://localhost:5173/
- Clients: http://localhost:5173/clients
- Add Client: http://localhost:5173/add-client
- Client Details: http://localhost:5173/client/[id]

## API Examples

### Create a new client
```bash
curl -X POST http://127.0.0.1:8000/api/clients/ \
  -H "Content-Type: application/json" \
  -d '{
    "name": "New Agency Client",
    "contact_name": "John Doe",
    "email": "john@example.com",
    "company_website": "https://example.com",
    "status": "ONBOARDING"
  }'
```

### Get client with tasks and progress
```bash
curl http://127.0.0.1:8000/api/clients/1/
```

### Generate reminder for a client
```bash
curl http://127.0.0.1:8000/api/clients/1/reminder/
```

### Send a reminder email
```bash
curl -X POST http://127.0.0.1:8000/api/clients/1/send_reminder/
```

### Preview scheduled reminders
```bash
python backend/manage.py send_scheduled_reminders --dry-run
```

### Run scheduled reminders
```bash
python backend/manage.py send_scheduled_reminders
```

### Mark a task as complete
```bash
curl -X PATCH http://127.0.0.1:8000/api/tasks/1/ \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

## Troubleshooting

### Port already in use
- Backend: `python manage.py runserver 8001`
- Frontend: Change port in vite.config.js

### CORS errors
- Make sure both services are running
- Django should be http://127.0.0.1:8000
- React should be http://localhost:5173

### Database reset
```bash
cd backend
rm db.sqlite3
python manage.py migrate
python manage.py populate_sample_data
```

## Next Steps

1. Explore the code and understand the architecture
2. Try modifying the client form
3. Add new default tasks or customize onboarding flow
4. Add authentication and authorization
