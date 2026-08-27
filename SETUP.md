# AgencyFlow - Initial Setup Guide

## First-Time Setup

Follow these steps to set up AgencyFlow from scratch.

### Prerequisites
- Python 3.8+
- Node.js 16+ and npm
- Git

### Step 0: Download the Project
```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd agencyflow
```

### Backend Setup

#### Step 1: Create Virtual Environment
```bash
python -m venv venv_fresh
```

#### Step 2: Activate Virtual Environment

**Windows:**
```bash
venv_fresh\Scripts\activate
```

**macOS/Linux:**
```bash
source venv_fresh/bin/activate
```

#### Step 3: Install Python Dependencies
```bash
pip install django djangorestframework django-cors-headers
```

#### Step 4: Run Migrations
```bash
python backend/manage.py migrate
```

#### Step 5: Populate Sample Data
```bash
python backend/manage.py populate_sample_data
```

#### Step 6: Start Django Server
```bash
python backend/manage.py runserver
```

Backend is now running at: **http://127.0.0.1:8000/api/**

### Frontend Setup

#### Step 1: Navigate to Frontend
```bash
cd frontend
```

#### Step 2: Install Dependencies
```bash
npm install
```

This will download and install all React, Axios, and Vite dependencies into `node_modules/`.

#### Step 3: Start Development Server
```bash
npm run dev
```

Frontend is now running at: **http://localhost:5173**

## Automated Startup

### Windows
```bash
START_AGENCYFLOW.bat
```

This will open two command windows - one for backend, one for frontend.

### Scheduled Reminders
Preview recipients with:
```bash
python backend/manage.py send_scheduled_reminders --dry-run
```

Run the reminder job with:
```bash
python backend/manage.py send_scheduled_reminders
```

On Windows, configure Task Scheduler to run `run_scheduled_reminders.bat`
once per day from the project folder.

### macOS/Linux
```bash
chmod +x start_agencyflow.sh
./start_agencyflow.sh
```

## Verify Everything Works

Once both servers are running, test these URLs:

1. **Backend API Browser**
   - Visit: http://127.0.0.1:8000/api/clients/
   - Should see JSON list of 6 sample clients

2. **Frontend Application**
   - Visit: http://localhost:5173
   - Should see AgencyFlow dashboard with 6 clients

3. **Create a Test Client**
   - Click "+ Add Client"
   - Fill in test information
   - Click "Create Client"
   - Should see new client with auto-created tasks

## Troubleshooting Initial Setup

### "Python not found"
- Install Python from https://www.python.org/downloads/
- Make sure to check "Add Python to PATH" during installation

### "npm not found"
- Install Node.js from https://nodejs.org/
- This includes npm automatically
- Restart terminal after installation

### "ModuleNotFoundError: No module named 'django'"
- Ensure virtual environment is activated
- Run: `pip install django djangorestframework django-cors-headers`

### "port 8000 already in use"
- Another application is using port 8000
- Run: `python manage.py runserver 8001` (different port)
- Or update React's api.js baseURL accordingly

### "port 5173 already in use"
- Another application is using port 5173
- Edit frontend/vite.config.js and change the port
- Update backend if needed for CORS

### "node_modules missing"
- Run: `npm install` in frontend directory
- This will reinstall all dependencies

### "Database errors"
- Run: `python manage.py migrate` in backend directory
- Run: `python manage.py populate_sample_data` to add sample clients

## After Initial Setup

Once everything is working:

1. Read README.md for full project documentation
2. Read QUICKSTART.md for quick reference
3. Read PRESENTATION.md for demo instructions
4. Read IMPLEMENTATION.md for technical details

## Project Structure Reminder

```
Project/
├── backend/           # Django project
│   ├── frontend/      # Django app
│   ├── manage.py
│   ├── db.sqlite3
│   └── venv_fresh/    # Python virtual environment
│
├── frontend/          # React project
│   ├── src/
│   ├── package.json
│   ├── node_modules/  # npm dependencies
│   └── vite.config.js
│
├── Documentation files (.md)
└── Startup scripts (.bat, .sh)
```

## Common Commands

### Backend (from backend/ directory with venv activated)
```bash
python manage.py runserver          # Start dev server
python manage.py migrate            # Apply migrations
python manage.py makemigrations     # Create migrations
python manage.py populate_sample_data  # Add sample clients
python manage.py createsuperuser    # Create admin user
python manage.py shell              # Python shell with Django
```

### Frontend (from frontend/ directory)
```bash
npm run dev              # Start dev server
npm run build            # Build for production
npm install              # Install dependencies
npm list                 # List installed packages
npm update              # Update packages
```

## Next Steps

1. ✅ Complete initial setup
2. ✅ Verify both servers running
3. ✅ Test API and UI
4. ✅ Create a test client
5. ✅ Read documentation
6. ✅ Practice demo flow
7. ✅ Review technical details
8. ✅ Prepare presentation

---

**Need Help?**
- Check README.md for detailed documentation
- Check QUICKSTART.md for quick reference
- Review error messages in terminal/console
- Verify Python and Node.js are installed correctly
