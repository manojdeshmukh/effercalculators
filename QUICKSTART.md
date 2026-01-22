# Quick Start Guide

## Get Started in 2 Minutes

### 1. Start the App
```bash
cd /Users/manojdeshmukh/Cursor/EfferCalculators
npm start
```

### 2. Test on Your iPad

**Option A: Using Expo Go (Easiest)**
1. Install "Expo Go" from the App Store on your iPad
2. Scan the QR code that appears in the terminal
3. The app will open on your iPad

**Option B: iOS Simulator (macOS only)**
```bash
npm run ios
```
Then select iPad as the device in the simulator menu.

### 3. Use the Calculators

The app has two tabs at the bottom:

#### 📈 SIP Calculator
- Enter monthly investment amount
- Set expected return rate
- Choose investment duration
- Toggle "Step-Up SIP" to increase investment yearly
- Toggle "Goal-Based" to calculate required investment for a target amount

#### 🧮 Compound Interest Calculator
- Enter principal amount
- Set interest rate and time period
- Choose compounding frequency (Monthly, Quarterly, etc.)
- Add optional monthly or yearly contributions
- View detailed breakdown

### 4. Features to Try

- **Real-time Updates**: Results update as you type
- **Year-by-Year Breakdown**: Click the button to see detailed yearly breakdown
- **Step-Up SIP**: Enable it and set 10% to see how increasing investment helps
- **Goal-Based**: Toggle it, enter ₹50,00,000 as goal to see required investment

## Troubleshooting

### Can't connect to iPad?
- Make sure iPad and computer are on the same WiFi network
- Try restarting the development server: `npm start -- --clear`

### App crashes on open?
- Check the terminal for error messages
- Try clearing cache: `npm start -- --clear`

### TypeScript errors?
- Reinstall dependencies: `rm -rf node_modules && npm install`

## Next Steps

For detailed information, see [README.md](README.md)

For building a standalone app for your iPad, see the "Build for Local Installation" section in the README.
