
'use server';

import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

type ContactMessage = {
  name: string;
  email: string;
  message: string;
};

export async function saveContactMessage(message: ContactMessage) {
  try {
    const docRef = await addDoc(collection(db, 'contacts'), {
      ...message,
      createdAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (e) {
    console.error('Error adding document: ', e);
    throw new Error('Could not save contact message.');
  }
}
