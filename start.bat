@echo off
echo ========================================
echo    FarmConnect - Starting Servers
echo ========================================
echo.

echo Starting Backend Server...
start "FarmConnect Backend" cmd /k "cd backend && npm run dev"

timeout /t 3 /nobreak >nul

echo Starting Frontend Server...
start "FarmConnect Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo ========================================
echo    Servers are starting...
echo ========================================
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Default Admin:
echo   Email: admin@farmconnect.com
echo   Password: admin123
echo.
echo Press any key to exit this window...
pause >nul


