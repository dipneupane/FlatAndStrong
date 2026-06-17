import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey:            "AIzaSyDgYFr0hLR1FCVWij7fJ-sHO3pOee5vp3M",
  authDomain:        "flatandstrong-93ad1.firebaseapp.com",
  projectId:         "flatandstrong-93ad1",
  storageBucket:     "flatandstrong-93ad1.firebasestorage.app",
  messagingSenderId: "837540324872",
  appId:             "1:837540324872:android:ede602abf859c6a33f93bd",
};

// Prevent duplicate app initialisation in Next.js hot-reload
const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
export const auth = getAuth(app);
