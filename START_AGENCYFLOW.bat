@echo off
REM AgencyFlow Startup Script for Windows

echo ============================================
echo    AgencyFlow - Project Startup Script
echo ============================================
echo.
echo This script will start both the Django backend
echo and React frontend servers.
echo.
echo Required: Python, Node.js/npm installed
echo.

REM Check if venv_fresh exists
if not exist "venv_fresh\" (
    echo Error: venv_fresh not found!
    echo Please run: python -m venv venv_fresh
    echo Then: venv_fresh\Scripts\pip install django djangorestframework django-cors-headers
    pause
    exit /b 1
)

echo Starting AgencyFlow...
echo.

REM Start backend in a new window
echo Starting Django backend server...
start "AgencyFlow Backend" cmd /k "cd backend && ..\venv_fresh\Scripts\python manage.py runserver"

REM Wait a bit for backend to start
timeout /t 3 /nobreak

REM Start frontend in a new window
echo Starting React frontend server...
start "AgencyFlow Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo ============================================
echo    Servers Starting...
echo.
echo Backend will be available at:
echo   http://127.0.0.1:8000/api/
echo.
echo Frontend will be available at:
echo   http://localhost:5173
echo.
echo Both windows will remain open showing server logs.
echo.
echo Close either window to stop that server.
echo ============================================

echo.
echo Scheduled reminders can be run from another terminal with:
echo   venv_fresh\Scripts\python backend\manage.py send_scheduled_reminders
