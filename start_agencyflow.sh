#!/bin/bash

echo "============================================"
echo "   AgencyFlow - Project Startup Script"
echo "============================================"
echo ""
echo "This script will start both the Django backend"
echo "and React frontend servers."
echo ""
echo "Required: Python, Node.js/npm installed"
echo ""

# Check if venv is created
if [ ! -d "venv_fresh" ]; then
    echo "Error: venv_fresh not found!"
    echo "Please run: python -m venv venv_fresh"
    echo "Then: source venv_fresh/bin/activate && pip install django djangorestframework django-cors-headers"
    exit 1
fi

echo "Starting AgencyFlow..."
echo ""

# Activate virtual environment and start backend
echo "Starting Django backend server..."
cd backend
../venv_fresh/bin/python manage.py runserver &
BACKEND_PID=$!
cd ..

# Wait a bit for backend to start
sleep 3

# Start frontend
echo "Starting React frontend server..."
cd frontend
npm run dev &
FRONTEND_PID=$!
cd ..

echo ""
echo "============================================"
echo "    Servers Starting..."
echo ""
echo "Backend will be available at:"
echo "   http://127.0.0.1:8000/api/"
echo ""
echo "Frontend will be available at:"
echo "   http://localhost:5173"
echo ""
echo "To stop the servers, press Ctrl+C"
echo "============================================"
echo ""

# Wait for both processes
wait $BACKEND_PID $FRONTEND_PID
