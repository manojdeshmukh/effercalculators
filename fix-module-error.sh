#!/bin/bash

# Fix "Unable to Resolve Module" Error
# This script will fix module resolution issues

echo "🔧 Fixing 'Unable to Resolve Module' Error..."
echo ""

cd /Users/manojdeshmukh/Cursor/EfferCalculators

# Step 1: Stop any running Metro bundler
echo "🛑 Stopping any running Metro bundler..."
lsof -ti:8081 | xargs kill -9 2>/dev/null
sleep 2

# Step 2: Clear all caches
echo "🧹 Clearing all caches..."
rm -rf .expo 2>/dev/null
rm -rf node_modules/.cache 2>/dev/null
rm -rf $TMPDIR/metro-* 2>/dev/null
rm -rf $TMPDIR/haste-* 2>/dev/null
echo "✅ Caches cleared"

# Step 3: Check if node_modules exists and has @expo/vector-icons
echo "📦 Checking dependencies..."
if [ ! -d "node_modules/@expo/vector-icons" ]; then
    echo "⚠️  @expo/vector-icons not found. Installing dependencies..."
    
    # Try to install
    if npm install 2>&1 | grep -q "EPERM"; then
        echo "⚠️  Permission error detected. Trying alternative methods..."
        echo ""
        echo "Please run one of these commands manually:"
        echo ""
        echo "Option 1: Fix npm cache permissions"
        echo "  sudo chown -R \$(whoami) ~/.npm"
        echo "  npm install"
        echo ""
        echo "Option 2: Clean install"
        echo "  rm -rf node_modules package-lock.json"
        echo "  npm install"
        echo ""
        echo "Option 3: Use alternative cache location"
        echo "  npm install --cache /tmp/.npm"
        echo ""
        exit 1
    else
        echo "✅ Dependencies installed"
    fi
else
    echo "✅ @expo/vector-icons found"
fi

# Step 4: Verify package.json has the dependency
if ! grep -q "@expo/vector-icons" package.json; then
    echo "❌ @expo/vector-icons missing from package.json"
    echo "   This should have been added. Please check BUILD_FIX.md"
    exit 1
fi

# Step 5: Clear watchman (if installed)
if command -v watchman &> /dev/null; then
    echo "🧹 Clearing Watchman..."
    watchman watch-del-all 2>/dev/null
    echo "✅ Watchman cleared"
fi

# Step 6: Start with cleared cache
echo ""
echo "🚀 Starting Expo with cleared cache..."
echo ""
echo "📱 On your iPad:"
echo "   1. Open Expo Go"
echo "   2. Scan the QR code or connect via local network"
echo "   3. The app should now load"
echo ""

npm start -- --clear
