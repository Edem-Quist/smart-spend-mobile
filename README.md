
# SmartSpend Expense Tracker

A React Native mobile application for tracking expenses and managing budgets, built with Expo.

## Features

- 📊 Dashboard with expense overview
- 💰 Expense tracking and categorization
- 📈 Analytics and spending insights
- 💳 Budget management
- 👤 User profile and settings
- 🔐 Authentication system

## Prerequisites

- Node.js (v18 or later)
- npm or yarn
- Expo Go app on your mobile device
- Expo CLI (optional, npx works too)

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Start the Development Server

```bash
npm start
# or
npx expo start
```

### 3. Run on Your Device

1. Install the **Expo Go** app from:
   - [App Store (iOS)](https://apps.apple.com/app/expo-go/id982107779)
   - [Google Play Store (Android)](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. Scan the QR code that appears in your terminal with:
   - **iOS**: Use the Camera app
   - **Android**: Use the Expo Go app

### 4. Alternative Run Commands

```bash
# Run on Android emulator
npm run android

# Run on iOS simulator (macOS only)
npm run ios
```

## Project Structure

```
├── App.tsx                 # Main app component with navigation
├── index.ts               # App entry point
├── app.json              # Expo configuration
├── package.json          # Dependencies and scripts
├── tsconfig.json         # TypeScript configuration
├── assets/               # Images and static assets
└── src/
    ├── components/       # Reusable UI components
    ├── contexts/         # React contexts for state management
    ├── hooks/           # Custom React hooks
    ├── screens/         # App screens/pages
    ├── types/           # TypeScript type definitions
    └── theme.ts         # App theme configuration
```

## Available Scripts

- `npm start` - Start Expo development server
- `npm run android` - Run on Android
- `npm run ios` - Run on iOS

## Technologies Used

- **React Native** - Mobile app framework
- **Expo** - Development platform and tools
- **TypeScript** - Type safety and developer experience
- **React Navigation** - Navigation library
- **React Native Paper** - Material Design UI components
- **Expo Vector Icons** - Icon library
- **AsyncStorage** - Local data persistence

## Development Notes

- The app uses React Navigation for screen navigation
- State management is handled through React Contexts
- UI components follow Material Design principles
- All screens are responsive and optimized for mobile

## Troubleshooting

### Common Issues & Solutions

#### 🚨 **Request Timeout / Connection Issues**
If you get timeout errors or can't connect:

1. **Reset Everything (Recommended first step):**
   ```bash
   # Stop any running servers first
   # Then delete cache and reinstall:
   
   Remove-Item -Recurse -Force node_modules, package-lock.json, .expo
   npm cache clean --force
   npm install
   npm start
   ```

2. **Try Different Connection Modes:**
   ```bash
   # Default (LAN mode)
   npm start
   
   # Tunnel mode (works through firewalls)
   npm run start-tunnel
   
   # Clear cache first
   npm run start-clear
   
   # Force LAN mode
   npm run start-lan
   ```

3. **Network Troubleshooting:**
   - Make sure your phone and computer are on the **same WiFi network**
   - Disable any VPN or proxy on your computer
   - Try temporarily disabling Windows Defender Firewall
   - Check if your router blocks device-to-device communication

4. **Test with Minimal App:**
   - Temporarily rename `App.tsx` to `App-main.tsx`
   - Rename `AppTest.tsx` to `App.tsx` 
   - Run `npm start` - you should see a simple test screen
   - If test works, the issue is in the main app code

#### 🔧 **Other Common Issues**

1. **QR Code not scanning**: Make sure your phone and computer are on the same network
2. **Metro bundler issues**: Clear cache with `npx expo start -c`
3. **Dependency conflicts**: Delete `node_modules` and run `npm install`
4. **Expo Go crashes**: Update Expo Go app to latest version

### Getting Help

- Check the [Expo Documentation](https://docs.expo.dev/)
- Visit [React Native Documentation](https://reactnative.dev/docs/getting-started)
- Search issues on the project's GitHub repository

## License

This project is private and proprietary.

## Original Design

The original project design is available at https://www.figma.com/design/w5jdEs2ZVa2DzXHNWUmgw0/SmartSpend-Expense-Tracker-App.
  