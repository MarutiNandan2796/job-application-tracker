@echo off
title Job Application Tracker - Quick Start
color 0A

echo =====================================================
echo  🚀 Job Application Tracker - Quick Start Menu
echo =====================================================
echo.
echo  Database: MongoDB Atlas (Configured ✅)
echo  Frontend: http://localhost:3000
echo  Backend:  http://localhost:5000
echo.

:menu
echo Choose an option:
echo [1] Setup Project (First time only)
echo [2] Start Backend Server
echo [3] Start Frontend Server
echo [4] Start Both Servers (Recommended)
echo [5] Project Info
echo [0] Exit
echo.
set /p choice="Enter your choice (0-5): "

if "%choice%"=="1" goto setup
if "%choice%"=="2" goto backend
if "%choice%"=="3" goto frontend
if "%choice%"=="4" goto both
if "%choice%"=="5" goto info
if "%choice%"=="0" goto exit
goto invalid

:setup
echo.
echo Installing dependencies...
cd backend
echo Installing backend dependencies...
call npm install
if errorlevel 1 (
    echo ❌ Failed to install backend dependencies
    pause
    goto menu
)
cd ..\frontend
echo Installing frontend dependencies...
call npm install
if errorlevel 1 (
    echo ❌ Failed to install frontend dependencies
    pause
    goto menu
)
cd ..
echo.
echo ✅ Setup completed successfully!
echo Database is configured for MongoDB Atlas
echo.
pause
goto menu

:backend
echo.
echo Starting Backend Server...
echo Database: MongoDB Atlas ✅
echo Port: 5000
echo.
cd backend
start "Backend Server" cmd /k "npm run dev"
goto menu

:frontend
echo.
echo Starting Frontend Server...
echo URL: http://localhost:3000
echo.
cd frontend
start "Frontend Server" cmd /k "npm run dev"
goto menu

:both
echo.
echo Starting both servers...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo Database: MongoDB Atlas ✅
echo.
cd backend
start "Backend Server" cmd /k "npm run dev"
timeout /t 3
cd ..\frontend
start "Frontend Server" cmd /k "npm run dev"
echo.
echo ✅ Both servers are starting!
echo Access your application at: http://localhost:3000
echo.
pause
goto menu

:info
echo.
echo =====================================================
echo  📋 Project Information
echo =====================================================
echo.
echo  🔗 URLs:
echo     Frontend: http://localhost:3000
echo     Backend:  http://localhost:5000/api
echo     Health:   http://localhost:5000/api/health
echo.
echo  💾 Database: MongoDB Atlas (Configured ✅)
echo     Cluster: mydata.ucn9ytj.mongodb.net
echo.
echo  🚀 Features:
echo     ✓ Job Application Tracking
echo     ✓ Status Management
echo     ✓ Resume Upload
echo     ✓ User Authentication
echo     ✓ Analytics Dashboard
echo.
pause
goto menu

:invalid
echo.
echo ❌ Invalid choice. Please enter 0-5.
timeout /t 2
goto menu

:exit
echo.
echo Thanks for using Job Application Tracker! 👋
echo.
timeout /t 2
exit