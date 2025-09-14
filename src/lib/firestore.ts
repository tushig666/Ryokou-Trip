
'use server';

import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import type { Firestore } from 'firebase-admin/firestore';
import type { ContactMessage } from '@/types/contact';

let db: Firestore | null = null;

function getDb() {
  if (!db) {
    // Initialize Firebase Admin for server-side operations
    const apps = getApps();
    if (!apps.length) {
      initializeApp({
        credential: cert({
          projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
          clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
          privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
        }),
      });
    }
    db = getFirestore();
  }
  return db;
}

export async function saveContactMessage(message: ContactMessage) {
  try {
    const firestore = getDb();
    const docRef = await firestore.collection('contacts').add({
      ...message,
      createdAt: new Date(),
    });
    return docRef.id;
  } catch (e) {
    console.error('Error adding document: ', e);
    throw new Error('Could not save contact message.');
  }
}
