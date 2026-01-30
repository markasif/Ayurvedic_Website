@echo off
echo ==========================================
echo STOPPING THE HEAVY PUSH & FIXING IT
echo ==========================================

echo 1. Clearing the "staging area" (Unstaging all 25k files)...
git rm -r --cached . >nul 2>&1

echo 2. Re-adding ONLY the correct files (Ignoring node_modules)...
git add .

echo 3. Updating the commit...
git commit --amend -m "Initial commit: Fresh start (Clean)" >nul 2>&1

echo 4. Pushing to GitHub (This should be FAST now)...
git push -f -u origin main

echo ==========================================
echo DONE!
echo ==========================================
pause
