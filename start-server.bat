@echo off
echo ========================================
echo    Newton School Web Server
echo ========================================
echo.
echo Starting web server on port 8000...
echo.
echo Your app will be available at:
echo   http://localhost:8000
echo.
echo To access from your phone:
echo   1. Connect phone to same WiFi
echo   2. Find your computer's IP address
echo   3. Open http://[YOUR-IP]:8000 on phone
echo.
echo Press Ctrl+C to stop the server
echo.

npx http-server -p 8000
