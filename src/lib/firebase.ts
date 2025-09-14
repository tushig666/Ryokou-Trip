
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  projectId: 'studio-4708070247-f930b',
  appId: '1:844181336932:web:27e3f83fc5fce504d34071',
  storageBucket: 'studio-4708070247-f930b.firebasestorage.app',
  apiKey: 'AIzaSyB3_XR8wrHKcz2V9CRFsb4vBTuEqMdCuQw',
  authDomain: 'studio-4708070247-f930b.firebaseapp.com',
  measurementId: '',
  messagingSenderId: '844181336932',
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app, {
  persistence: undefined,
  authDomain: firebaseConfig.authDomain,
});
const db = getFirestore(app);

export { app, auth, db };
