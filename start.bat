@echo off
cd /d "C:\Users\Mohamed\AppData\Local\Temp\opencode\propalyyoussef"
echo Stopping old server...
taskkill /f /im node.exe >nul 2>&1
timeout /t 2 /nobreak >nul
echo Starting PROPALYYOUSSEF...
start "" http://localhost:3000
npm run dev
pause
