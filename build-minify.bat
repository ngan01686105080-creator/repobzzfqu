@echo off
echo ========================================
echo   Building Production (Minified Only)
echo ========================================
echo.

REM Create dist directory
if exist dist (
    echo [CLEAN] Removing old dist folder...
    rmdir /s /q dist
)
echo [CREATE] Creating dist folder...
mkdir dist
mkdir dist\public
mkdir dist\public\js
mkdir dist\public\styles
mkdir dist\public\meta
mkdir dist\locales

REM Check if terser is installed
where terser >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Terser not found! Installing...
    call npm install -g terser
)

echo.
echo ========================================
echo   Step 1: Minifying JavaScript
echo ========================================
echo.

echo [1/8] Minifying config.js...
call terser public/js/config.js -o dist/public/js/config.js -c -m

echo [2/8] Minifying utils.js...
call terser public/js/utils.js -o dist/public/js/utils.js -c -m

echo [3/8] Minifying modal.js...
call terser public/js/modal.js -o dist/public/js/modal.js -c -m

echo [4/8] Minifying app.js...
call terser public/js/app.js -o dist/public/js/app.js -c -m

echo [5/8] Minifying geo-service.js...
call terser public/js/geo-service.js -o dist/public/js/geo-service.js -c -m

echo [6/8] Minifying i18n.js...
call terser public/js/i18n.js -o dist/public/js/i18n.js -c -m

echo [7/8] Minifying language-detector.js...
call terser public/js/language-detector.js -o dist/public/js/language-detector.js -c -m

echo [8/8] Minifying language-switcher.js...
call terser public/js/language-switcher.js -o dist/public/js/language-switcher.js -c -m

echo.
echo ========================================
echo   Step 2: Copying CSS
echo ========================================
echo.

echo [CSS] Copying CSS files...
copy public\styles\*.css dist\public\styles\ >nul

echo.
echo ========================================
echo   Step 3: Copying Assets
echo ========================================
echo.

echo [COPY] Copying images...
xcopy public\*.png dist\public\ /Y /Q >nul 2>&1
xcopy public\*.jpg dist\public\ /Y /Q >nul 2>&1
xcopy public\*.gif dist\public\ /Y /Q >nul 2>&1
xcopy public\*.svg dist\public\ /Y /Q >nul 2>&1

echo [COPY] Copying meta folder...
xcopy public\meta\*.* dist\public\meta\ /Y /Q >nul 2>&1

echo [COPY] Copying fonts...
if exist public\fonts (
    mkdir dist\public\fonts 2>nul
    xcopy public\fonts\*.* dist\public\fonts\ /Y /Q >nul 2>&1
)

echo [COPY] Copying locales folder...
xcopy locales\*.* dist\locales\ /Y /Q >nul 2>&1

echo [COPY] Copying other files...
copy public\robots.txt dist\public\ >nul 2>&1

echo.
echo ========================================
echo   Step 4: Copying HTML Files
echo ========================================
echo.

echo [HTML] Copying HTML files...
copy required.html dist\required.html >nul
copy index.html dist\index.html >nul

echo.
echo [VERCEL] Copying Vercel config...
copy dist-vercel.json dist\vercel.json >nul

echo.
echo ========================================
echo   Build Complete!
echo ========================================
echo.
echo Production files (minified) are ready in: dist\
echo.
echo Folder structure:
echo   dist\
echo   ├── index.html
echo   ├── required.html
echo   ├── locales\ (50+ language files)
echo   └── public\
echo       ├── js\ (minified)
echo       ├── styles\
echo       ├── meta\
echo       └── assets
echo.
echo You can now deploy the 'dist' folder!
echo.
pause

