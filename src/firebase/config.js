import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getAnalytics, isSupported } from 'firebase/analytics';

// TODO: Replace with your actual Firebase project config from the Firebase console
// https://console.firebase.google.com/
const firebaseConfig = {
  apiKey:            'YOUR_API_KEY',
  authDomain:        'YOUR_PROJECT_ID.firebaseapp.com',
  projectId:         'YOUR_PROJECT_ID',
  storageBucket:     'YOUR_PROJECT_ID.appspot.com',
  messagingSenderId: 'YOUR_MESSAGING_SENDER_ID',
  appId:             'YOUR_APP_ID',
  measurementId:     'YOUR_MEASUREMENT_ID',
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

export const db   = getFirestore(app);
export const auth = getAuth(app);

export async function initAnalytics() {
  const supported = await isSupported();
  if (supported) {
    return getAnalytics(app);
  }
  return null;
}

export default app;
