@echo off
REM Quick Start Script for Uravugal on Windows
REM This script sets up both frontend and backend

echo.
echo ╔════════════════════════════════════════╗
echo ║   Uravugal - Quick Start Setup         ║
echo ║   ^!$  Your Caring Grocery Store         ║
echo ╚════════════════════════════════════════╝
echo.

REM Check Node.js installation
node --version >nul 2>&1
if errorlevel 1 (
    echo Error: Node.js is not installed
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo [OK] Node.js version:
node --version

echo.
echo Setting up Backend...
cd backend
call npm install
echo [OK] Backend dependencies installed
echo.

echo Setting up Frontend...
cd ..\frontend
call npm install
echo [OK] Frontend dependencies installed
echo.

echo Setup Complete!
echo.
echo [*] Starting Backend and Frontend servers...
echo.

REM Start Backend server in a new window
cd ..\backend
start "Uravugal Backend" cmd /k "npm run dev"

REM Start Frontend server in a new window
cd ..\frontend
start "Uravugal Frontend" cmd /k "npm run dev"

echo.
echo ✓ Servers are starting...
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:5173
echo.
echo Opening Frontend in browser...
timeout /t 3 /nobreak
start http://localhost:5173
echo.
pause
