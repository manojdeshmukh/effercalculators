# How to Install Calculator App on iPad

## Quick Method: Expo Go (Recommended)

### Step 1: Install Expo Go
- Open **App Store** on your iPad
- Search for "**Expo Go**"
- Install (it's free)

### Step 2: Connect to Development Server
Your Mac terminal should show a QR code. If you can't see it:

**Option A: Using QR Code**
1. Open **Expo Go** on iPad
2. Tap "**Scan QR Code**"
3. Point at the QR code in your Mac terminal
4. App will load automatically

**Option B: Using Local Network**
1. Ensure iPad and Mac are on **same WiFi**
2. Open **Expo Go** on iPad
3. Look under "**Recent**" or "**Local development**"
4. Tap "**EfferCalculators**" when it appears

### Troubleshooting
- If app doesn't appear: Press `r` in terminal to reload
- If QR code not visible: Run `npm start` again
- Network issues: Try tunnel mode: `npm start -- --tunnel`

---

## Permanent Installation Method

### Prerequisites
1. Apple ID
2. Mac with Xcode installed
3. iPad connected to Mac via cable or WiFi

### Step 1: Install EAS CLI
```bash
npm install -g eas-cli
```

### Step 2: Login to Expo
```bash
eas login
```
(Create a free Expo account if you don't have one)

### Step 3: Configure Build
```bash
cd /Users/manojdeshmukh/Cursor/EfferCalculators
eas build:configure
```

Select:
- Platform: iOS
- Bundle identifier: e.g., `com.yourname.effercalculators`

### Step 4: Create Development Build
```bash
eas build --profile development --platform ios
```

This will:
- Build your app in the cloud (~10-20 minutes)
- Generate a download link

### Step 5: Install on iPad

**Method A: Using Simulator/Device via Expo Orbit**
1. Install Expo Orbit on Mac: https://expo.dev/orbit
2. Download the build
3. Drag and drop to install

**Method B: Ad-hoc Distribution**
1. After build completes, you'll get a download URL
2. Open URL on your iPad's Safari
3. Install the app (you may need to trust the developer certificate)
4. Go to Settings → General → Device Management
5. Trust your developer certificate

**Method C: TestFlight**
```bash
eas build --profile production --platform ios
```
Then submit to TestFlight for easier distribution

### Step 6: Add to Home Screen
Once installed, the app appears on your home screen like any other app!

---

## Method Comparison

| Feature | Expo Go | Development Build | Production Build |
|---------|---------|-------------------|------------------|
| Setup Time | 2 minutes | 20-30 minutes | 1-2 hours |
| Installation | QR scan | Manual install | TestFlight/Direct |
| Updates | Instant | Quick | Need rebuild |
| Expo Go Required | Yes | No | No |
| Code Changes | Hot reload | Need rebuild | Need rebuild |
| Best For | Development/Testing | Beta testing | Final version |

---

## Recommended Workflow

1. **For Development**: Use Expo Go (fastest)
2. **For Testing**: Create development build
3. **For Production**: Create production build + TestFlight

---

## Quick Commands Reference

```bash
# Start development server
npm start

# Start with tunnel (if same WiFi doesn't work)
npm start -- --tunnel

# Build for development
eas build --profile development --platform ios

# Build for production
eas build --profile production --platform ios

# Check build status
eas build:list
```

---

## Support

- Expo Documentation: https://docs.expo.dev/
- Building for iOS: https://docs.expo.dev/build/setup/
- EAS Build: https://docs.expo.dev/build/introduction/
