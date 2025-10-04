@echo off
echo Starting Book Management API Server...
echo.
echo If you get "port already in use" error:
echo 1. Press Ctrl+C to stop this
echo 2. Run: taskkill /F /IM node.exe
echo 3. Run: npm run start
echo.
npm run start
pause
