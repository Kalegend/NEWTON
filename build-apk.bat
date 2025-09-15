@echo off
echo ========================================
echo    Newton School APK Builder
echo ========================================
echo.

echo [1/5] Checking if Node.js is installed...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)
echo ✓ Node.js found

echo.
echo [2/5] Installing Cordova globally...
npm install -g cordova
if %errorlevel% neq 0 (
    echo ERROR: Failed to install Cordova
    pause
    exit /b 1
)
echo ✓ Cordova installed

echo.
echo [3/5] Creating Cordova project...
if exist "newton-school-app" (
    echo Removing existing project...
    rmdir /s /q "newton-school-app"
)

cordova create newton-school-app com.newtonschool.app "Newton School"
if %errorlevel% neq 0 (
    echo ERROR: Failed to create Cordova project
    pause
    exit /b 1
)
echo ✓ Cordova project created

echo.
echo [4/5] Adding Android platform...
cd newton-school-app
cordova platform add android
if %errorlevel% neq 0 (
    echo ERROR: Failed to add Android platform
    pause
    exit /b 1
)
echo ✓ Android platform added

echo.
echo [5/5] Copying web files and building APK...
echo Copying files...
xcopy /E /I /Y "..\*" "www\" /EXCLUDE:exclude.txt
echo ✓ Files copied

echo Building APK...
cordova build android
if %errorlevel% neq 0 (
    echo ERROR: Failed to build APK
    echo Make sure Android Studio and Android SDK are installed
    pause
    exit /b 1
)

echo.
echo ========================================
echo    BUILD SUCCESSFUL!
echo ========================================
echo.
echo APK Location: newton-school-app\platforms\android\app\build\outputs\apk\debug\app-debug.apk
echo.
echo To install on your phone:
echo 1. Enable "Developer Options" and "USB Debugging" on your phone
echo 2. Connect your phone via USB
echo 3. Run: adb install app-debug.apk
echo.
pause
