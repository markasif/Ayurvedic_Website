@echo off
setlocal
echo ==============================================
echo FINAL CLEANUP & FORCE PUSH
echo ==============================================

echo 1. Removing old git history...
rmdir /s /q .git

echo 2. Writing clean .gitignore...
(
echo node_modules/
echo .next/
echo .pnp
echo .pnp.js
echo coverage/
echo out/
echo build/
echo .DS_Store
echo *.pem
echo npm-debug.log*
echo yarn-debug.log*
echo yarn-error.log*
echo .env*.local
echo .vercel
echo *.tsbuildinfo
echo next-env.d.ts
) > .gitignore

echo 3. Initializing new git repo...
git init

echo 4. Adding files...
git add .

echo 5. Verifying node_modules is IGNORED...
git status --porcelain | find "node_modules/"
if %errorlevel% equ 0 (
    echo.
    echo DANGER: node_modules is STILL being tracked!
    echo Something is wrong. Stopping script.
    pause
    exit /b
)
echo SUCCESS: node_modules is correctly ignored.

echo 6. Committing...
git commit -m "Fresh Start"

echo 7. Pushing to GitHub (Ayurvedic_Website)...
git remote add origin https://github.com/markasif/Ayurvedic_Website.git
git push -u origin main --force

echo ==============================================
echo DONE!
echo ==============================================
pause
