# Fix: "Unable to Resolve Module" Error on iPad

## Quick Fix

Run this command to fix the module resolution error:

```bash
cd /Users/manojdeshmukh/Cursor/EfferCalculators
./fix-module-error.sh
```

Or manually:

```bash
# 1. Stop Metro bundler
lsof -ti:8081 | xargs kill -9 2>/dev/null

# 2. Clear all caches
rm -rf .expo node_modules/.cache

# 3. Install dependencies (if not done)
npm install

# 4. Start with cleared cache
npm start -- --clear
```

## Common Causes

### 1. Missing Package Installation
The `@expo/vector-icons` package was added to `package.json` but may not be installed yet.

**Fix:**
```bash
npm install
```

If you get permission errors:
```bash
sudo chown -R $(whoami) ~/.npm
npm install
```

### 2. Stale Metro Bundler Cache
Metro bundler cache can become stale and cause module resolution issues.

**Fix:**
```bash
npm start -- --clear
```

Or clear manually:
```bash
rm -rf .expo
rm -rf node_modules/.cache
rm -rf $TMPDIR/metro-*
rm -rf $TMPDIR/haste-*
```

### 3. Node Modules Out of Sync
Sometimes `node_modules` gets out of sync with `package.json`.

**Fix:**
```bash
rm -rf node_modules package-lock.json
npm install
npm start -- --clear
```

### 4. Watchman Issues (if installed)
Watchman can sometimes cache incorrect file states.

**Fix:**
```bash
watchman watch-del-all
npm start -- --clear
```

## Step-by-Step Complete Fix

1. **Stop the development server** (if running)
   - Press `Ctrl+C` in the terminal where `npm start` is running
   - Or: `lsof -ti:8081 | xargs kill -9`

2. **Install missing dependencies**
   ```bash
   cd /Users/manojdeshmukh/Cursor/EfferCalculators
   npm install
   ```

3. **Clear all caches**
   ```bash
   rm -rf .expo
   rm -rf node_modules/.cache
   ```

4. **Verify @expo/vector-icons is installed**
   ```bash
   ls node_modules/@expo/vector-icons
   ```
   Should show the package directory, not an error.

5. **Restart with cleared cache**
   ```bash
   npm start -- --clear
   ```

6. **On iPad:**
   - Close Expo Go completely (swipe up from bottom, swipe up on Expo Go)
   - Reopen Expo Go
   - Scan QR code or connect via local network

## If Still Not Working

### Check the Exact Error Message

Look at the error on your iPad or in the terminal. It should say something like:
- `Unable to resolve module '@expo/vector-icons'`
- `Cannot find module '@expo/vector-icons'`

### Verify Package Installation

```bash
# Check if package exists
ls -la node_modules/@expo/vector-icons

# Check package.json
grep "@expo/vector-icons" package.json
```

Both should show the package exists.

### Nuclear Option: Complete Clean Install

```bash
# Stop everything
lsof -ti:8081 | xargs kill -9 2>/dev/null

# Remove everything
rm -rf node_modules
rm -rf package-lock.json
rm -rf .expo
rm -rf node_modules/.cache

# Reinstall
npm install

# Start fresh
npm start -- --clear
```

## Expected Result

After fixing, you should see:
- ✅ No "Unable to resolve module" errors
- ✅ App loads on iPad
- ✅ Tab bar icons appear correctly
- ✅ Both calculators work

## Still Having Issues?

1. **Check terminal output** - Look for specific error messages
2. **Check iPad Expo Go logs** - Shake device or three-finger tap → View logs
3. **Verify network connection** - Both devices on same WiFi
4. **Try tunnel mode:**
   ```bash
   npm start -- --tunnel --clear
   ```

## Quick Reference

```bash
# Quick fix (all in one)
./fix-module-error.sh

# Manual fix
npm install && npm start -- --clear

# Complete reset
rm -rf node_modules package-lock.json .expo && npm install && npm start -- --clear
```
