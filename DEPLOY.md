# Friend Keeper — Deploy Guide

## Prerequisites

- Node.js 18+
- Expo CLI: `npm install -g expo-cli @expo/eas-cli`
- Firebase CLI: `npm install -g firebase-tools`

---

## 1. Firebase Setup

### Create a Firebase project

1. Go to [console.firebase.google.com](https://console.firebase.google.com)
2. Create a new project → name it `friend-keeper`
3. Enable **Firestore Database** (start in test mode)
4. Enable **Authentication** → Email/Password + Google
5. Enable **Analytics** (optional)

### Configure credentials

Copy your Firebase config from **Project Settings → Your apps → Web app** and update `src/firebase/config.js`:

```js
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID",
};
```

Update `.firebaserc`:
```json
{ "projects": { "default": "YOUR_FIREBASE_PROJECT_ID" } }
```

---

## 2. Deploy Web App to Firebase Hosting

```bash
# Install dependencies
npm install

# Build the web bundle
npm run build:web
# Output goes to ./dist/

# Login to Firebase
firebase login

# Deploy
firebase deploy --only hosting
```

Your app will be live at `https://YOUR_PROJECT.web.app`

---

## 3. Build Android APK / AAB for Google Play

### Set up EAS Build

```bash
# Login to your Expo account
eas login

# Configure the project (run once)
eas build:configure
```

### Add google-services.json

1. In the Firebase console → Project Settings → Your apps
2. Add an **Android app** with package name `io.friendkeeper.app`
3. Download `google-services.json` and place it in the project root

### Build

```bash
# Preview APK (for internal testing)
eas build --platform android --profile preview

# Production AAB (for Google Play)
eas build --platform android --profile production
```

### Submit to Google Play

```bash
# After setting up google-play-service-account.json
eas submit --platform android --profile production
```

---

## 4. Environment Variables

Create a `.env` file (never commit this):

```
EXPO_PUBLIC_FIREBASE_API_KEY=...
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=...
EXPO_PUBLIC_FIREBASE_PROJECT_ID=...
```

Then update `src/firebase/config.js` to read from `process.env.EXPO_PUBLIC_*`.

---

## 5. Firestore Data Model

```
users/{uid}
  name: string
  level: number
  xp: number
  streak: number
  isPremium: boolean
  createdAt: timestamp

users/{uid}/friends/{friendId}
  name: string
  tag: string
  tier: "INNER" | "CLOSE" | "ORBIT" | "FADING"
  score: number
  decay: number
  lastContactDate: timestamp
  since: string
  hue: number
  channels: string[]
  streak: number

users/{uid}/interactions/{interactionId}
  friendId: string
  type: "msg" | "call" | "meet"
  duration: number
  xpEarned: number
  createdAt: timestamp
```
