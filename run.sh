#!/bin/bash
# run.sh

echo "====================================="
echo " Starting FullStack Notes App Setup  "
echo "====================================="

# Function to run cleanup before exiting
cleanup() {
    echo "Stopping servers..."
    kill $BACKEND_PID
    kill $FRONTEND_PID
    exit
}

# Catch interrupt signal (Ctrl+C) to cleanup
trap cleanup SIGINT SIGTERM

echo "[1/2] Setting up the Backend..."
cd backend
npm install
npx prisma generate

# Start backend server in the background
npm run start:dev &
BACKEND_PID=$!

cd ..

echo "[2/2] Setting up the Frontend..."
cd frontend
npm install

# Start frontend server in the background
npm run dev &
FRONTEND_PID=$!

cd ..

echo "====================================="
echo " Applications are starting up!       "
echo " Backend: http://localhost:3000      "
echo " Frontend: Default is http://localhost:5173"
echo " Press Ctrl+C to stop both servers.  "
echo "====================================="

# Wait so the script doesn't exit immediately
wait $BACKEND_PID
wait $FRONTEND_PID
