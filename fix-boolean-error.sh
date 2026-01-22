#!/bin/bash

# Fix Boolean Type Error by Downgrading react-native-screens

echo "🔧 Fixing 'expected dynamic type boolean' Error..."
echo ""

cd /Users/manojdeshmukh/Cursor/EfferCalculators

# Check current installed version
CURRENT_VERSION=$(cat node_modules/react-native-screens/package.json 2>/dev/null | grep '"version"' | head -1 | cut -d'"' -f4)
echo "Current installed version: $CURRENT_VERSION"

# Check package.json version
PACKAGE_VERSION=$(cat package.json | grep "react-native-screens" | cut -d'"' -f4)
echo "Package.json version: $PACKAGE_VERSION"
echo ""

if [ "$CURRENT_VERSION" = "4.20.0" ] || [ "$CURRENT_VERSION" = "4.17.0" ] || [ "$CURRENT_VERSION" = "4.18.0" ] || [ "$CURRENT_VERSION" = "4.19.0" ]; then
    echo "⚠️  Problematic version detected. Need to downgrade to 4.16.0"
    echo ""
    
    # Stop Metro bundler
    echo "🛑 Stopping Metro bundler..."
    lsof -ti:8081 | xargs kill -9 2>/dev/null
    sleep 2
    
    # Remove the problematic package
    echo "🗑️  Removing react-native-screens..."
    rm -rf node_modules/react-native-screens
    
    # Clear caches
    echo "🧹 Clearing caches..."
    rm -rf .expo 2>/dev/null
    rm -rf node_modules/.cache 2>/dev/null
    rm -rf $TMPDIR/metro-* 2>/dev/null
    rm -rf $TMPDIR/haste-* 2>/dev/null
    
    # Install the correct version
    echo "📦 Installing react-native-screens@4.16.0..."
    if npm install react-native-screens@4.16.0 2>&1 | grep -q "EPERM"; then
        echo ""
        echo "⚠️  Permission error. Please run:"
        echo "   sudo chown -R \$(whoami) ~/.npm"
        echo "   npm install react-native-screens@4.16.0"
        exit 1
    fi
    
    # Verify installation
    NEW_VERSION=$(cat node_modules/react-native-screens/package.json 2>/dev/null | grep '"version"' | head -1 | cut -d'"' -f4)
    if [ "$NEW_VERSION" = "4.16.0" ]; then
        echo "✅ Successfully installed react-native-screens@4.16.0"
    else
        echo "⚠️  Version check failed. Installed: $NEW_VERSION"
    fi
    
    echo ""
    echo "🚀 Starting Expo with cleared cache..."
    echo ""
    echo "📱 On your iPad:"
    echo "   1. Close Expo Go completely"
    echo "   2. Reopen Expo Go"
    echo "   3. Reconnect to the app"
    echo ""
    
    npm start -- --clear
else
    if [ "$CURRENT_VERSION" = "4.16.0" ]; then
        echo "✅ Correct version (4.16.0) already installed"
        echo ""
        echo "If you're still seeing the error, try:"
        echo "  1. Clear cache: npm start -- --clear"
        echo "  2. Restart Expo Go on iPad"
    else
        echo "⚠️  Unknown version: $CURRENT_VERSION"
        echo "Expected: 4.16.0"
    fi
fi
