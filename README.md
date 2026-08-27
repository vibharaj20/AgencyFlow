# AgencyFlow - Client Onboarding Automation

A full-stack web application that automates client onboarding processes for digital marketing agencies. Built with **React** (frontend), **Django** (backend), and **SQLite** (database).

## Project Overview

AgencyFlow solves a common pain point in growing agencies: repetitive manual tracking of client onboarding tasks. Instead of updating spreadsheets and sending manual follow-up emails, AgencyFlow automatically:

- Creates onboarding checklists when new clients sign up
- Tracks task completion status
- Calculates onboarding progress
- Generates personalized reminder emails automatically

## Features

### Core Features
- **Client Management**: Create and manage client records with contact information
- **Automated Task Creation**: Automatically generates 6 standard onboarding tasks for new clients
- **Progress Tracking**: Real-time progress calculation showing completion percentage
- **Task Management**: Mark tasks as complete/incomplete with timestamps
- **Email Automation**: Send welcome emails and personalized reminder emails
- **Scheduled Reminders**: Run daily reminders with duplicate-send protection
- **Dashboard**: Visual overview of all clients and onboarding status
- **Responsive Design**: Works on desktop and mobile devices

### Sample Data
The application comes with 6 sample clients in various stages of onboarding:
- ABC Dental (67% complete)
- Green Leaf Cafe (33% complete)
- Nova Fitness (100% complete)
- BrightPath Consulting (83% complete)
- Urban Bloom Salon (50% complete)
- Peak Realty (17% complete)

## Tech Stack

### Frontend
- **React 18.2** - UI framework
- **Vite** - Build tool and dev server
- **Axios** - HTTP client
- **React Router** - Client-side routing
- **CSS3** - Styling

### Backend
- **Django 6.1** - Web framework
- **Django REST Framework** - REST API
- **Django CORS Headers** - Cross-origin request handling
- **SQLite** - Database

## Project Structure

```
agencyflow/
├── backend/
│   ├── backend/
│   │   ├── settings.py       # Django configuration
│   │   ├── urls.py           # URL routing
│   │   ├── wsgi.py
│   │   └── asgi.py
│   ├── clients/
│   │   ├── models.py         # Client and OnboardingTask models
│   │   ├── views.py          # API viewsets
│   │   ├── serializers.py    # DRF serializers
│   │   ├── services.py       # Business logic (task creation, reminders)
│   │   ├── urls.py           # API routes
│   │   ├── management/
│   │   │   └── commands/
│   │   │       └── populate_sample_data.py  # Sample data generator
│   │   └── ...
│   ├── manage.py
│   └── db.sqlite3            # Local database (created after migration)
│
├── frontend/
│   ├── src/
│   │   ├── components/       # Reusable React components
│   │   │   ├── Navbar.jsx
│   │   │   ├── ClientCard.jsx
│   │   │   ├── ProgressBar.jsx
│   │   │   └── TaskItem.jsx
│   │   ├── pages/            # Page components
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Clients.jsx
│   │   │   ├── ClientDetails.jsx
│   │   │   └── AddClient.jsx
│   │   ├── services/
│   │   │   └── api.js        # Axios API client
│   │   ├── styles/           # CSS stylesheets
│   │   ├── App.jsx           # Main app component with routing
│   │   └── main.jsx          # Entry point
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── .gitignore
│
├── README.md
└── .gitignore
```

## Getting Started

### Run After Downloading from GitHub

1. Install **Git**, **Python 3.8+**, and **Node.js 16+** (Node.js includes npm).
2. Clone the repository and enter the project folder:
   ```bash
   git clone <YOUR_GITHUB_REPOSITORY_URL>
   cd agencyflow
   ```
3. Create and activate the Python environment from the project root:
   ```powershell
   python -m venv venv_fresh
   .\venv_fresh\Scripts\Activate.ps1
   ```
   On macOS/Linux, use `source venv_fresh/bin/activate` instead.
4. Install backend packages:
   ```bash
   python -m pip install django djangorestframework django-cors-headers
   ```
5. Prepare the database and sample clients:
   ```bash
   python backend/manage.py migrate
   python backend/manage.py populate_sample_data
   ```
6. Install frontend packages:
   ```bash
   cd frontend
   npm install
   cd ..
   ```
7. Start the application with `START_AGENCYFLOW.bat` on Windows, or use two terminals:
   ```bash
   # Terminal 1
   python backend/manage.py runserver

   # Terminal 2
   cd frontend
   npm run dev
   ```
8. Open **http://localhost:5173/**. Keep both server terminals open.

For real Gmail delivery, set `EMAIL_HOST_USER`, `EMAIL_HOST_PASSWORD`, and
`DEFAULT_FROM_EMAIL` before starting the backend. Without these variables,
emails are printed in the backend terminal for local testing.

For Windows PowerShell, use persistent user variables so Task Scheduler can
access them after a restart:
```powershell
setx EMAIL_HOST_USER "yourgmail@gmail.com"
setx EMAIL_HOST_PASSWORD "your-16-character-gmail-app-password"
setx DEFAULT_FROM_EMAIL "yourgmail@gmail.com"
```
Restart PowerShell and the backend after running `setx`. Gmail requires an
App Password; do not use your normal Gmail password. Never commit credentials
to GitHub.

Preview scheduled reminders without sending:
```powershell
python backend/manage.py send_scheduled_reminders --dry-run
```

Run scheduled reminders manually:
```powershell
python backend/manage.py send_scheduled_reminders
```

On Windows, configure Task Scheduler to run `run_scheduled_reminders.bat`
once per day from the downloaded project folder.

### Prerequisites
- Python 3.8+
- Node.js 16+ and npm
- Git

### Backend Setup

1. **From the project root, create the environment:**
   ```bash
   python -m venv venv_fresh
   
   # Windows
   venv_fresh\Scripts\activate
   
   # macOS/Linux
   source venv_fresh/bin/activate
   ```

2. **Install dependencies:**
   ```bash
   python -m pip install django djangorestframework django-cors-headers
   ```

3. **Apply migrations:**
   ```bash
   python backend/manage.py migrate
   ```

4. **Load sample data:**
   ```bash
   python backend/manage.py populate_sample_data
   ```

5. **Start the development server:**
   ```bash
   python backend/manage.py runserver
   ```
   The backend will be available at `http://127.0.0.1:8000/api/`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   The frontend will be available at `http://localhost:5173`

## API Endpoints

### Clients
- `GET /api/clients/` - List all clients
- `POST /api/clients/` - Create new client (auto-creates tasks)
- `GET /api/clients/{id}/` - Get client details with tasks
- `PATCH /api/clients/{id}/` - Update client
- `DELETE /api/clients/{id}/` - Delete client
- `GET /api/clients/{id}/reminder/` - Generate reminder message
- `POST /api/clients/{id}/send_reminder/` - Send reminder email

### Tasks
- `GET /api/tasks/` - List all tasks
- `GET /api/tasks/{id}/` - Get task details
- `PATCH /api/tasks/{id}/` - Update task (mark complete/incomplete)
- `DELETE /api/tasks/{id}/` - Delete task

## Database Models

### Client
```python
- id (PK)
- name (CharField)
- contact_name (CharField)
- email (EmailField)
- company_website (URLField, optional)
- status (Choice: ONBOARDING, ACTIVE)
- created_at (DateTimeField, auto_now_add)
- last_reminder_sent_at (DateTimeField, optional)
- progress (Property: calculated percentage)
```

### OnboardingTask
```python
- id (PK)
- client (FK to Client, CASCADE)
- name (CharField)
- completed (BooleanField)
- due_date (DateField, optional)
- completed_at (DateTimeField, optional)
```

## Default Onboarding Tasks

When a new client is created, the following tasks are automatically generated:
1. Upload company logo
2. Upload brand guidelines
3. Provide website/CMS access
4. Provide social media access
5. Provide Google Analytics access
6. Complete business questionnaire

## Usage Flow

### Creating a New Client
1. Click **"+ Add Client"** in the navigation
2. Fill in client information (name, contact, email, website)
3. Click **"Create Client"**
4. The system automatically creates 6 onboarding tasks
5. Tasks appear on the client details page

### Tracking Progress
1. View the **Dashboard** for an overview of all clients
2. Click on any client card to see detailed onboarding checklist
3. Check off completed tasks by clicking the checkbox
4. Progress bar updates automatically

### Generating Reminders
1. Open a client's details page
2. Scroll to **"Generate Reminder"** button
3. Click to generate a personalized reminder message
4. Click **Send Email** to send it through the configured email provider, or copy it for manual use

### Scheduled Reminders
1. Preview eligible clients with `python backend/manage.py send_scheduled_reminders --dry-run`.
2. Send reminders with `python backend/manage.py send_scheduled_reminders`.
3. Schedule `run_scheduled_reminders.bat` with Windows Task Scheduler to run daily.

## Features Explained

### Automatic Task Creation
When you create a client via `POST /api/clients/`, the `perform_create()` method in the viewset automatically calls the `create_onboarding_tasks()` service, creating all 6 default tasks.

### Progress Calculation
The `progress` property on the Client model calculates the percentage of completed tasks:
```python
@property
def progress(self):
    total = self.tasks.count()
    if total == 0:
        return 0
    completed = self.tasks.filter(completed=True).count()
    return round(completed / total * 100)
```

### Reminder Generation
The `generate_reminder()` service creates a personalized message that lists all incomplete tasks:
```
Hi [Contact Name],

We're excited to continue your onboarding with our agency.

We're still waiting on the following items:

- [Incomplete Task 1]
- [Incomplete Task 2]
...

Once we receive these, our team can move forward with your project.

Thank you!
```

### Email and Scheduling
New clients receive a welcome email from `perform_create()`. Reminder emails
are sent through Django's configured mailer and the successful send time is
stored in `Client.last_reminder_sent_at`.

The scheduled command selects clients that are still `ONBOARDING`, have at
least one incomplete task, and have not received a reminder within the last
three days. Change the interval with `--days`:
```powershell
python backend/manage.py send_scheduled_reminders --days 7
```
The command is safe to preview with `--dry-run`. Configure Windows Task
Scheduler to run `run_scheduled_reminders.bat` daily. The batch file uses its
own project directory, so it works even when Task Scheduler starts in another
working directory.

## Styling

The application uses a modern, clean design with:
- Color scheme: Blues (#3498db) for primary actions, greens (#2ecc71) for success
- Responsive grid layouts for mobile-first design
- Card-based UI for better organization
- Progress bars with gradient fills
- Smooth transitions and hover effects

## Development

### Running Tests
Backend tests can be created in `clients/tests.py`.

To run tests:
```bash
python backend/manage.py test
```

### Building for Production

**Backend:**
```bash
# Use a production WSGI server like Gunicorn
pip install gunicorn
gunicorn backend.wsgi
```

**Frontend:**
```bash
cd frontend
npm run build
# Creates optimized build in dist/ folder
```

## Troubleshooting

### Backend module not found
Activate `venv_fresh`, or use the environment's executable directly:
```powershell
.\venv_fresh\Scripts\python.exe backend\manage.py check
```

### Frontend cannot reach the API
Confirm the Django server is running on `http://127.0.0.1:8000` and the
frontend is running on `http://localhost:5173`. These origins are configured
in Django's CORS settings.

### Emails are not arriving
Without Gmail variables, email content appears in the backend terminal by
design. Confirm the three variables are set in the same Windows user account
that runs the scheduled task, then restart the terminal and backend. Check
that the Gmail App Password is correct.

### Scheduled task does nothing
Run this first from the project root:
```powershell
.\run_scheduled_reminders.bat
```
Then run the same batch file from Task Scheduler's **Run** action. Review the
task history and set the task's **Start in** directory to the project folder.

### Reset local sample data
This deletes the local database data and recreates the sample clients:
```powershell
Remove-Item backend\db.sqlite3 -ErrorAction SilentlyContinue
python backend/manage.py migrate
python backend/manage.py populate_sample_data
```

## Current Limitations

- The application has no authentication; it is intended for local development.
- SQLite is suitable for a small demo, not a multi-user production deployment.
- Reminder scheduling depends on Windows Task Scheduler or an equivalent OS scheduler.
- Email delivery errors are returned to the caller but are not yet stored in an email history table.
- Task due dates exist in the data model but are not automatically assigned by the default checklist.

## Future Enhancements

### High Priority
- User authentication and authorization
- Client portal for self-service task updates
- File upload for documents (logo, guidelines, etc.)
- Email delivery history and retry handling

### Medium Priority
- Email templates with customization
- Analytics dashboard showing onboarding funnel
- Task due dates and automatic escalation
- Notes/comments on tasks

### Advanced Features
- AI-powered email generation with customization
- Integration with email providers (Gmail, Outlook)
- Webhook system for external integrations
- Multi-language support
- Export reports to PDF/Excel

## Known Limitations

- No authentication system (all data is visible to all users)
- Reminders are generated but not sent automatically
- No file upload support
- No scheduled tasks
- Single-tenant application

## Troubleshooting

### Django Server Won't Start
```bash
# Check if port 8000 is already in use
lsof -i :8000  # macOS/Linux
netstat -ano | findstr :8000  # Windows

# Use different port
python manage.py runserver 8001
```

### React Development Server Issues
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Or restart the dev server
npm run dev
```

### CORS Errors
- Ensure Django is running on `http://127.0.0.1:8000`
- Ensure React is running on `http://localhost:5173`
- Check CORS_ALLOWED_ORIGINS in `backend/settings.py`

### Database Issues
```bash
# Reset database (deletes all data)
rm db.sqlite3
python manage.py migrate
python manage.py populate_sample_data
```

## Performance Considerations

For production deployment:
- Use a production database (PostgreSQL, MySQL) instead of SQLite
- Add database indexing on frequently queried fields
- Implement caching for API responses
- Use a reverse proxy (Nginx) for static files
- Enable gzip compression
- Add rate limiting to API endpoints

## License

This project is provided as-is for educational and demonstration purposes.

## Author

Created as a demonstration of modern full-stack web development practices.

---

**Getting Help:**
- Check the Django documentation: https://docs.djangoproject.com/
- React docs: https://react.dev
- DRF docs: https://www.django-rest-framework.org/
