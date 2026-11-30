@echo off
cd /d "%~dp0"
title Systelligence Local Dev Server

if not exist "node_modules" (
  echo Installing dependencies...
  call npm install
)

echo Starting Systelligence local server at http://localhost:3000 ...
start "" cmd /c "timeout /t 2 /nobreak >nul & start http://localhost:3000"
call npm run dev
pause
