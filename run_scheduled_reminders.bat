@echo off
setlocal
cd /d "%~dp0"

if not exist "venv_fresh\Scripts\python.exe" (
    echo AgencyFlow virtual environment not found.
    exit /b 1
)

venv_fresh\Scripts\python.exe backend\manage.py send_scheduled_reminders
