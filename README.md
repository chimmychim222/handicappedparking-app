# SpotGuard - Accessible Parking Violation Reporter

A cross-platform mobile app (iOS & Android) that empowers citizens to report vehicles illegally parked in accessible/handicapped parking spaces. Built with React Native and Expo.

## Features

- **Photo Capture** - Take up to 4 photos per report (license plate, full vehicle, signage, etc.)
- **GPS Tagging** - Automatically captures GPS coordinates of the violation
- **Detailed Reports** - Record license plate, vehicle info, violation type, and notes
- **Report History** - Track all your submitted reports and their status
- **Gallery Upload** - Pick photos from your camera roll as an alternative
- **Offline Storage** - Reports are saved locally on device

## Violation Types Supported

- No placard or plate displayed
- Expired placard
- Placard holder not present
- Blocking access aisle
- In van-accessible spot without van permit
- Other violations

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- Expo Go app on your phone ([iOS](https://apps.apple.com/app/expo-go/id982107779) / [Android](https://play.google.com/store/apps/details?id=host.exp.exponent))

### Installation

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/handicappedparking-app.git
cd handicappedparking-app

# Install dependencies
npm install

# Start the development server
npx expo start
```

### Running on Your Phone

1. Install the **Expo Go** app on your iPhone or Android phone
2. Run `npx expo start` in the project directory
3. Scan the QR code shown in the terminal with your phone's camera (iOS) or the Expo Go app (Android)

### Building for Production

```bash
# Build for iOS
npx expo build:ios

# Build for Android
npx expo build:android
```

## Tech Stack

- **React Native** with **Expo** - Cross-platform mobile framework
- **expo-camera** - Camera access for photo capture
- **expo-location** - GPS coordinate capture
- **expo-image-picker** - Gallery photo selection
- **React Navigation** - Screen navigation (tabs + stack)
- **AsyncStorage** - Local report persistence

## Project Structure

```
handicappedparking-app/
├── App.js                    # Root component with navigation
├── app.json                  # Expo configuration
├── src/
│   ├── screens/
│   │   ├── HomeScreen.js     # Landing page with how-it-works guide
│   │   ├── CameraScreen.js   # Camera capture + photo management
│   │   ├── ReportFormScreen.js   # Violation details form
│   │   ├── ConfirmationScreen.js # Success confirmation
│   │   ├── HistoryScreen.js      # List of submitted reports
│   │   └── ReportDetailScreen.js # Individual report details
│   └── utils/
│       └── storage.js        # AsyncStorage helpers
└── assets/                   # App icons and splash screens
```

## Next Steps (Backend Integration)

This app currently stores reports locally. To connect it to law enforcement:

1. **Set up a backend API** (e.g., Node.js/Express, Firebase, or Supabase)
2. **Add user authentication** (email/password or phone number)
3. **Upload photos** to cloud storage (AWS S3, Firebase Storage, etc.)
4. **Submit reports** to your API which forwards them to local authorities
5. **Push notifications** for report status updates

## License

MIT
