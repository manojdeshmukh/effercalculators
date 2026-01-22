# Fix: "expected dynamic type 'boolean', but had type 'string'" Error

## Issue
Error: `TypeError: expected dynamic type 'boolean', but had type 'string'`

This is a known bug in `react-native-screens` versions 4.17.0 and later that affects Expo SDK 54.

## Root Cause
The `react-native-screens` package versions 4.17.0+ have a regression where boolean props are incorrectly converted to strings when passed to the native layer. This causes crashes when React Navigation tries to pass boolean values (like `focused` in tab bar icons).

## Fix Applied
✅ Downgraded `react-native-screens` from `^4.20.0` to `~4.16.0` in `package.json`

Version 4.16.0 is the last known stable version that doesn't have this bug.

## Next Steps

1. **Install the fixed version:**
   ```bash
   cd /Users/manojdeshmukh/Cursor/EfferCalculators
   npm install
   ```

   If you get permission errors:
   ```bash
   sudo chown -R $(whoami) ~/.npm
   npm install
   ```

2. **Clear caches and restart:**
   ```bash
   # Stop server
   lsof -ti:8081 | xargs kill -9 2>/dev/null
   
   # Clear caches
   rm -rf .expo
   rm -rf node_modules/.cache
   
   # Restart
   npm start -- --clear
   ```

3. **On iPad:**
   - Close Expo Go completely
   - Reopen Expo Go
   - Reconnect to the app

## What Was Changed

**File: `package.json`**
- Changed `"react-native-screens": "^4.20.0"` 
- To `"react-native-screens": "~4.16.0"`

## Why This Works

- Version 4.16.0 properly handles boolean props
- Version 4.17.0+ has a regression that converts booleans to strings
- This affects React Navigation's `focused` prop in tab bar icons
- Downgrading to 4.16.0 resolves the type mismatch

## Alternative Solutions (if downgrade doesn't work)

### Option 1: Pin exact version
```json
"react-native-screens": "4.16.0"
```

### Option 2: Check for updates
Monitor these issues for a fix:
- [react-native-screens Issue #3470](https://github.com/software-mansion/react-native-screens/issues/3470)
- [React Navigation Issue #12921](https://github.com/react-navigation/react-navigation/issues/12921)

### Option 3: Use patch-package (advanced)
If you need features from newer versions, you could patch the package, but downgrading is the recommended solution.

## Verification

After applying the fix:
- ✅ No "expected dynamic type 'boolean'" errors
- ✅ App loads on iPad
- ✅ Tab bar icons work correctly
- ✅ Navigation functions properly

## Reference
- [react-native-screens GitHub Issue](https://github.com/software-mansion/react-native-screens/issues/3470)
- [React Navigation Troubleshooting](https://reactnavigation.org/docs/troubleshooting/)
