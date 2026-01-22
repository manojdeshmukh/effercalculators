# Troubleshooting: Expo App Not Opening on iPad

## Quick Diagnostic Steps

### Step 1: Verify Prerequisites
- [ ] **Expo Go is installed** on your iPad from the App Store
- [ ] **Development server is running** on your Mac (you should see a QR code in terminal)
- [ ] **iPad and Mac are on the same WiFi network**

### Step 2: Check Development Server

1. **Start the server** (if not already running):
   ```bash
   cd /Users/manojdeshmukh/Cursor/EfferCalculators
   npm start
   ```

2. **You should see**:
   - A QR code in the terminal
   - A message like "Metro waiting on exp://..."
   - Options to press `i` for iOS simulator, `a` for Android, etc.

### Step 3: Connect iPad to Development Server

**Method A: Scan QR Code (Recommended)**
1. Open **Expo Go** app on iPad
2. Tap **"Scan QR Code"** button
3. Point iPad camera at the QR code in your Mac terminal
4. The app should load automatically

**Method B: Local Network Connection**
1. Ensure both devices are on the same WiFi
2. Open **Expo Go** on iPad
3. Look under **"Recent"** or **"Local development"** section
4. Tap **"EfferCalculators"** when it appears

**Method C: Manual URL Entry**
1. In terminal, look for a URL like `exp://192.168.x.x:8081`
2. In Expo Go, tap **"Enter URL manually"**
3. Type the URL exactly as shown

---

## Common Issues & Solutions

### Issue 1: "Unable to connect to development server"

**Solution A: Use Tunnel Mode**
```bash
npm start -- --tunnel
```
This creates a tunnel through Expo's servers, bypassing local network issues.

**Solution B: Check Firewall Settings**
1. On Mac: System Settings → Network → Firewall
2. Make sure Node.js/Expo is allowed through firewall
3. Or temporarily disable firewall to test

**Solution C: Verify Same Network**
- Check iPad WiFi: Settings → WiFi → [Your Network Name]
- Check Mac WiFi: System Settings → Network → WiFi
- Both should show the same network name

### Issue 2: QR Code Not Scanning

**Solution A: Increase Terminal Font Size**
- Make QR code larger in terminal settings
- Or use `npm start -- --tunnel` for a web-based QR code

**Solution B: Use Manual URL**
- Look for the URL in terminal (e.g., `exp://192.168.1.100:8081`)
- Enter it manually in Expo Go

**Solution C: Check Terminal Display**
- Try a different terminal (iTerm2, Terminal.app)
- Some terminals don't display QR codes well

### Issue 3: App Appears But Crashes Immediately

**Solution A: Check Terminal for Errors**
- Look for red error messages in terminal
- Common issues: missing dependencies, TypeScript errors

**Solution B: Clear Cache and Restart**
```bash
npm start -- --clear
```

**Solution C: Reinstall Dependencies**
```bash
rm -rf node_modules
npm install
npm start
```

### Issue 4: "Expo Go" App Not Found on iPad

**Solution:**
1. Open **App Store** on iPad
2. Search for **"Expo Go"** (by Expo)
3. Install the app (it's free)
4. Make sure you're using the official Expo Go app, not a different app

### Issue 5: App Doesn't Appear in "Recent" Section

**Solution A: Restart Development Server**
- Press `Ctrl+C` in terminal to stop server
- Run `npm start` again
- Wait 10-15 seconds, then check Expo Go again

**Solution B: Force Refresh in Expo Go**
- Close Expo Go completely (swipe up from bottom, swipe up on Expo Go)
- Reopen Expo Go
- Check "Recent" section again

**Solution C: Use Tunnel Mode**
```bash
npm start -- --tunnel
```
This makes the app discoverable even if local network discovery fails.

### Issue 6: "Network request failed" Error

**Solution A: Check Network Connection**
- Ensure both devices have internet connection
- Try accessing a website on iPad to verify connectivity

**Solution B: Restart Network Services**
- On Mac: Turn WiFi off and on
- On iPad: Settings → WiFi → Turn off, then on
- Restart development server

**Solution C: Use Tunnel Mode**
```bash
npm start -- --tunnel
```

### Issue 7: Port Already in Use

**Error:** `Error: listen EADDRINUSE: address already in use :::8081`

**Solution:**
```bash
# Find and kill the process using port 8081
lsof -ti:8081 | xargs kill -9

# Then start again
npm start
```

---

## Step-by-Step Complete Reset

If nothing works, try this complete reset:

1. **Stop the development server** (Ctrl+C in terminal)

2. **Clear all caches:**
   ```bash
   cd /Users/manojdeshmukh/Cursor/EfferCalculators
   rm -rf node_modules
   npm cache clean --force
   npm install
   ```

3. **Clear Expo cache:**
   ```bash
   npm start -- --clear
   ```

4. **On iPad:**
   - Close Expo Go completely
   - Reopen Expo Go
   - Clear Expo Go cache: Settings → Expo Go → Clear Cache (if available)

5. **Start fresh:**
   ```bash
   npm start -- --tunnel
   ```

6. **Connect:**
   - Scan QR code or use manual URL entry

---

## Alternative: Use iOS Simulator (Mac Only)

If you can't get iPad connection working, test on Mac simulator:

```bash
npm run ios
```

Then in the simulator menu: **Device → iPad** (choose your iPad model)

---

## Still Not Working?

### Check These:

1. **Expo CLI Version:**
   ```bash
   npx expo --version
   ```
   Should be compatible with Expo SDK 54

2. **Node.js Version:**
   ```bash
   node --version
   ```
   Should be v18 or later

3. **Check for TypeScript Errors:**
   ```bash
   npx tsc --noEmit
   ```

4. **Verify App Configuration:**
   - Check `app.json` is valid JSON
   - Check `package.json` has correct dependencies

### Get More Information:

1. **Enable Verbose Logging:**
   ```bash
   EXPO_DEBUG=true npm start
   ```

2. **Check Expo Go Logs:**
   - In Expo Go, shake device or use three-finger tap
   - Check "Logs" or "Debug" section

3. **Check Terminal Output:**
   - Look for any error messages
   - Check the full URL shown in terminal

---

## Quick Reference Commands

```bash
# Start development server
npm start

# Start with tunnel (bypasses network issues)
npm start -- --tunnel

# Clear cache and start
npm start -- --clear

# Run on iOS simulator (Mac only)
npm run ios

# Check for errors
npx tsc --noEmit

# Reinstall everything
rm -rf node_modules && npm install
```

---

## Need More Help?

- Expo Documentation: https://docs.expo.dev/
- Expo Forums: https://forums.expo.dev/
- Check terminal output for specific error messages
- Share the error message for more targeted help
