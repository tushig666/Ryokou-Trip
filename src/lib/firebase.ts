
// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

let app;
let auth;
let db;

if (typeof window !== 'undefined') {
  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyB3_XR8wrHKcz2V9CRFsb4vBTuEqMdCuQw",
    authDomain: "studio-4708070247-f930b.firebaseapp.com",
    projectId: "studio-4708070247-f930b",
    storageBucket: "studio-4708070247-f930b.firebasestorage.app",
    messagingSenderId: "844181336932",
    appId: "1:844181336932:web:27e3f83fc5fce504d34071"
  };

  // Initialize Firebase only on client side
  app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
  auth = getAuth(app);
  db = getFirestore(app);
}

export { app, auth, db };
