#!/bin/bash

echo "🚀 Starting Student Chaos Manager Demo..."

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing frontend dependencies..."
    npm install
fi

if [ ! -d "server/node_modules" ]; then
    echo "📦 Installing backend dependencies..."
    cd server && npm install && cd ..
fi

echo "✅ Dependencies installed!"
echo ""
echo "🎯 Starting servers..."
echo "   - Backend: http://localhost:5000"
echo "   - Frontend: http://localhost:5173"
echo ""
echo "Press Ctrl+C to stop both servers"
echo ""

# Start both servers
concurrently \
  --names "BACKEND,FRONTEND" \
  --prefix-colors "blue,green" \
  "cd server && npm run dev" \
  "npm run dev"