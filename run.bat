@echo off
setlocal
echo =====================================
echo  Starting FullStack Notes App
echo =====================================

title FullStack App

echo [1/2] Setting up Backend...
cd backend
call npm install
call npx prisma generate
start "Backend Server" cmd /k "npm run start:dev"

cd ..

echo [2/2] Setting up Frontend...
cd frontend
call npm install
start "Frontend Server" cmd /k "npm run dev"

cd ..

echo =====================================
echo  Servers are starting in new windows!
echo  Frontend will be at http://localhost:5173
echo  Backend is at http://localhost:3000
echo =====================================
pause
