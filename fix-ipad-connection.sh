#!/bin/bash

# Quick Fix Script for iPad Connection Issues
# Run this script to diagnose and fix common Expo connection problems

echo "🔍 Diagnosing Expo iPad Connection Issues..."
echo ""

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: Please run this script from the EfferCalculators directory"
    exit 1
fi

# Check Node.js version
echo "📦 Checking Node.js version..."
NODE_VERSION=$(node --version | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "⚠️  Warning: Node.js version should be 18 or higher (you have $(node --version))"
else
    echo "✅ Node.js version: $(node --version)"
fi
echo ""

# Check if dependencies are installed
echo "📦 Checking dependencies..."
if [ ! -d "node_modules" ]; then
    echo "⚠️  node_modules not found. Installing dependencies..."
    npm install
else
    echo "✅ Dependencies installed"
fi
echo ""

# Check for port conflicts
echo "🔌 Checking if port 8081 is available..."
if lsof -ti:8081 > /dev/null 2>&1; then
    echo "⚠️  Port 8081 is in use. Attempting to free it..."
    lsof -ti:8081 | xargs kill -9 2>/dev/null
    sleep 2
    echo "✅ Port 8081 is now available"
else
    echo "✅ Port 8081 is available"
fi
echo ""

# Clear caches
echo "🧹 Clearing caches..."
rm -rf .expo 2>/dev/null
echo "✅ Expo cache cleared"
echo ""

# Provide options
echo "🚀 Ready to start! Choose an option:"
echo ""
echo "1. Start with local network (fastest, requires same WiFi)"
echo "2. Start with tunnel (works across networks, slower)"
echo "3. Start with cleared cache"
echo "4. Just show me the commands"
echo ""
read -p "Enter choice (1-4): " choice

case $choice in
    1)
        echo ""
        echo "🚀 Starting Expo with local network..."
        echo "📱 Make sure your iPad and Mac are on the same WiFi network"
        echo "📱 Open Expo Go on iPad and scan the QR code"
        echo ""
        npm start
        ;;
    2)
        echo ""
        echo "🚀 Starting Expo with tunnel mode..."
        echo "📱 This works even if devices are on different networks"
        echo "📱 Open Expo Go on iPad and scan the QR code"
        echo ""
        npm start -- --tunnel
        ;;
    3)
        echo ""
        echo "🚀 Starting Expo with cleared cache..."
        echo "📱 Open Expo Go on iPad and scan the QR code"
        echo ""
        npm start -- --clear
        ;;
    4)
        echo ""
        echo "📋 Commands you can run:"
        echo ""
        echo "  # Start normally (local network)"
        echo "  npm start"
        echo ""
        echo "  # Start with tunnel (works across networks)"
        echo "  npm start -- --tunnel"
        echo ""
        echo "  # Start with cleared cache"
        echo "  npm start -- --clear"
        echo ""
        echo "  # Run on iOS simulator (Mac only)"
        echo "  npm run ios"
        ;;
    *)
        echo "Invalid choice. Run the script again."
        exit 1
        ;;
esac
