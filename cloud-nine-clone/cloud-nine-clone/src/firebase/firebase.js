
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Firebase Configuration
const config = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID
};

// Check Whether Firebase is Enabled
export const useFirebase =
    import.meta.env.VITE_USE_FIREBASE === "true";

// Initialize Firebase App
const app =
    useFirebase && config.apiKey && config.projectId
        ? initializeApp(config)
        : null;

// Initialize Firebase Authentication
export const auth = app ? getAuth(app) : null;

// Initialize Firestore Database
export const db = app ? getFirestore(app) : null;
