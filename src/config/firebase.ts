import { initializeApp } from 'firebase/app';
import { getAuth, initializeAuth, getReactNativePersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyCZY-9Nckdjxxwy9YRL85Q7AxuXWf2C4IU",
  authDomain: "nagarmitram.firebaseapp.com",
  projectId: "nagarmitram",
  storageBucket: "nagarmitram.firebasestorage.app",
  messagingSenderId: "293654565321",
  appId: "1:293654565321:web:95dfc161a6e571773a5818",
  measurementId: "G-RNS6ZLFRD4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth with AsyncStorage persistence for React Native
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});

export { auth };
export default app;
