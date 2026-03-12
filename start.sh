#!/bin/bash
# start.sh — Launch Portal (backend + frontend)

echo ""
echo "  ██████╗  ██████╗ ██████╗ ████████╗ █████╗ ██╗     "
echo "  ██╔══██╗██╔═══██╗██╔══██╗╚══██╔══╝██╔══██╗██║     "
echo "  ██████╔╝██║   ██║██████╔╝   ██║   ███████║██║     "
echo "  ██╔═══╝ ██║   ██║██╔══██╗   ██║   ██╔══██║██║     "
echo "  ██║     ╚██████╔╝██║  ██║   ██║   ██║  ██║███████╗"
echo "  ╚═╝      ╚═════╝ ╚═╝  ╚═╝   ╚═╝   ╚═╝  ╚═╝╚══════╝"
echo ""
echo "  Team & Project Management Portal"
echo ""
echo "  Demo login: admin@portal.com / password123"
echo ""

# Install dependencies if needed
if [ ! -d "backend/node_modules" ]; then
  echo "📦 Installing backend dependencies..."
  cd backend && npm install && cd ..
fi

if [ ! -d "frontend/node_modules" ]; then
  echo "📦 Installing frontend dependencies..."
  cd frontend && npm install && cd ..
fi

# Start backend
echo "🚀 Starting backend on http://localhost:3001"
cd backend && node server.js &
BACKEND_PID=$!

sleep 1

# Start frontend
echo "⚡ Starting frontend on http://localhost:5173"
cd ../frontend && npm run dev &
FRONTEND_PID=$!

echo ""
echo "✅ Portal is running!"
echo "   Frontend → http://localhost:5173"
echo "   Backend  → http://localhost:3001"
echo ""
echo "   Press Ctrl+C to stop"

# Wait for both
wait $BACKEND_PID $FRONTEND_PID
