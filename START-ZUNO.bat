@echo off
title ZUNO Hostel Portal - Launcher
color 0A
echo.
echo  ============================================
echo       ZUNO Hostel Residency Portal
echo  ============================================
echo.
echo  Checking Node.js installation...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    color 0C
    echo.
    echo  [ERROR] Node.js is NOT installed on this computer.
    echo.
    echo  Please install Node.js first:
    echo  1. Go to https://nodejs.org
    echo  2. Download the LTS version
    echo  3. Install it, then run this file again.
    echo.
    pause
    exit /b 1
)

echo  Node.js found: 
node --version
echo.
echo  Starting ZUNO Hostel Portal...
echo  Please wait for the server to start...
echo.
echo  Once started, open your browser and go to:
echo.
echo       http://localhost:3000
echo.
echo  ============================================
echo  Press Ctrl+C to stop the server
echo  ============================================
echo.

cd /d "%~dp0"
npm run dev
pause
