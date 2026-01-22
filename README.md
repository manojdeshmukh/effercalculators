# Effer Calculators - iPad Financial Calculators

A React Native app built with Expo for iPad, featuring two advanced financial calculators:
1. **SIP Calculator** - Systematic Investment Plan calculator with step-up and goal-based features
2. **Compound Interest Calculator** - Comprehensive compound interest calculator with multiple compounding frequencies

## Features

### SIP Calculator
- Calculate future value of SIP investments
- **Step-Up SIP**: Increase monthly investment by a percentage annually
- **Goal-Based Calculation**: Calculate required monthly investment to reach a target amount
- Year-by-year breakdown of investments and returns
- Real-time calculation updates
- Input validation and error handling

### Compound Interest Calculator
- Calculate compound interest with different compounding frequencies:
  - Monthly
  - Quarterly
  - Semi-annually
  - Annually
- Optional monthly contributions (with monthly compounding)
- Optional yearly contributions
- Detailed breakdown showing:
  - Principal growth
  - Contribution growth
  - Interest earned
- Year-by-year breakdown

## Prerequisites

- Node.js (v18 or later)
- npm or yarn
- Expo Go app on your iPad (for testing)
- For local testing: Xcode (macOS only) or iPad simulator

## Installation

1. Navigate to the project directory:
```bash
cd EfferCalculators
```

2. Install dependencies (already done):
```bash
npm install
```

## Running the App

### Option 1: Using Expo Go (Recommended for iPad)

1. Start the development server:
```bash
npm start
```

2. Scan the QR code with your iPad camera or Expo Go app
3. The app will open in Expo Go on your iPad

### Option 2: Using iOS Simulator (macOS only)

1. Start the iOS simulator:
```bash
npm run ios
```

2. Select iPad as the device in the simulator

### Option 3: Build for Local Installation

To create a standalone build for your iPad:

1. Install EAS CLI:
```bash
npm install -g eas-cli
```

2. Login to Expo:
```bash
eas login
```

3. Configure the build:
```bash
eas build:configure
```

4. Build for iOS:
```bash
eas build --platform ios --profile development
```

5. Install the generated .ipa file on your iPad using Apple Configurator or similar tools

## Project Structure

```
EfferCalculators/
├── App.tsx                           # Main app with navigation
├── app.json                          # Expo configuration
├── package.json                      # Dependencies
├── src/
│   ├── components/
│   │   ├── SIPCalculator.tsx        # SIP calculator component
│   │   └── CompoundCalculator.tsx   # Compound interest calculator
│   ├── utils/
│   │   ├── sipCalculations.ts       # SIP calculation functions
│   │   └── compoundCalculations.ts  # Compound interest functions
│   └── types/
│       └── index.ts                 # TypeScript type definitions
└── assets/                          # App assets
```

## Usage Guide

### SIP Calculator

1. **Basic SIP Calculation**:
   - Enter monthly investment amount
   - Set expected annual return rate
   - Enter investment duration in years
   - View future value, total invested, and returns

2. **Step-Up SIP**:
   - Enable "Step-Up SIP" toggle
   - Enter annual step-up percentage
   - Investment amount increases each year

3. **Goal-Based Calculation**:
   - Enable "Goal-Based Calculation" toggle
   - Enter your target amount
   - App calculates required monthly investment

4. **Year-by-Year Breakdown**:
   - Click "Show Year-by-Year Breakdown" button
   - View detailed breakdown for each year

### Compound Interest Calculator

1. **Basic Calculation**:
   - Enter principal amount
   - Set annual interest rate
   - Enter time period in years
   - Select compounding frequency

2. **With Contributions**:
   - For monthly compounding: Add monthly contributions
   - Add yearly contributions (works with all frequencies)

3. **View Results**:
   - Final amount
   - Principal growth vs Contribution growth
   - Total interest earned
   - Year-by-year breakdown

## Technical Details

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **Navigation**: React Navigation (Bottom Tabs)
- **UI**: Custom styled components optimized for iPad
- **Orientation**: Supports both portrait and landscape
- **Platform**: iPad-optimized (but works on iPhone too)

## Formulas Used

### SIP (Systematic Investment Plan)
```
FV = P × [((1 + r)^n - 1) / r] × (1 + r)
```
Where:
- FV = Future Value
- P = Monthly Investment
- r = Monthly Rate of Return
- n = Number of Months

### Compound Interest
```
A = P(1 + r/n)^(nt)
```
Where:
- A = Final Amount
- P = Principal
- r = Annual Interest Rate
- n = Compounding Frequency per Year
- t = Time in Years

## iPad Optimization

The app is specifically optimized for iPad with:
- Larger touch targets (minimum 44pt)
- Responsive layout that adapts to orientation
- Maximum content width for better readability
- Large, readable fonts
- Spacious padding and margins
- Split-view friendly design

## Troubleshooting

### App won't start
```bash
# Clear cache and restart
npm start -- --clear
```

### TypeScript errors
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

### Build issues
```bash
# Clean and rebuild
expo prebuild --clean
```

## Development Commands

- `npm start` - Start Expo development server
- `npm run ios` - Run on iOS simulator
- `npm run android` - Run on Android emulator
- `npm run web` - Run in web browser

## License

This project is for personal/local use and is not intended for App Store distribution.

## Support

For issues or questions, refer to:
- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation Documentation](https://reactnavigation.org/)
- [React Native Documentation](https://reactnative.dev/)
