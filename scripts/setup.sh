#!/bin/bash

# Setup script for Solid WebID Profile Viewer
echo "🚀 Setting up Solid WebID Profile Viewer..."

# Check if pnpm is installed
if command -v pnpm &> /dev/null; then
    echo "✅ pnpm found, using pnpm for installation..."
    pnpm install
elif command -v npm &> /dev/null; then
    echo "✅ npm found, using npm for installation..."
    npm install
elif command -v yarn &> /dev/null; then
    echo "✅ yarn found, using yarn for installation..."
    yarn install
else
    echo "❌ No package manager found. Please install Node.js and npm/pnpm/yarn."
    exit 1
fi

echo ""
echo "🎉 Setup complete! You can now start the development server:"
echo ""
if command -v pnpm &> /dev/null; then
    echo "  pnpm dev"
elif command -v npm &> /dev/null; then
    echo "  npm run dev"
else
    echo "  yarn dev"
fi
echo ""
echo "📖 Open http://localhost:5173 in your browser"
