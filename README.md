# SRV Electricals — Expo App

React Native (Expo) version of the SRV Electricals rewards app.

## Screens
- **Onboarding** — Landing + Login (Electrician / Dealer toggle)
- **Home** — Points card, banner carousel, quick actions, featured products, recent activity
- **Scan** — QR code scanner UI with success state
- **Rewards** — Rewards store with progress bars
- **Product** — Full product catalogue with category filters
- **Profile / More** — User profile, KYC details, settings, edit modal
- **Wallet** — Points history, bank transfer, buy schemes

## Setup & Run

```bash
# Install dependencies
npm install

# Start Expo dev server
npx expo start

# Run on Android
npx expo start --android

# Run on iOS
npx expo start --ios

# Run on Web
npx expo start --web
```

## Dependencies
- **Expo SDK 52**
- **React Native 0.76**
- **expo-linear-gradient** — gradients on header, banners, cards
- **@expo/vector-icons** — Ionicons for all icons
- **expo-router** — navigation (optional, not used in this setup)
- **react-native-safe-area-context** — safe area padding
- **react-native-screens** — optimized navigation screens

## Notes
- All UI/UX faithfully matches the original web app
- Color palette identical (`#FF6B6B`, `#2D3561`, `#F8F7FF`, etc.)
- QR scanning UI is mocked (no camera permission needed for demo)
- For real QR scanning, add `expo-camera` or `expo-barcode-scanner`
- For WhatsApp deep links, `Linking.openURL()` is already wired
- Images load from `srvelectricals.com` CDN directly
