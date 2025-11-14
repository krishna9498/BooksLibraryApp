import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBOshdEenwGveIgtabVWm4pMQuqkp3Msgs",
  authDomain: "booklibrary-b8a60.firebaseapp.com",
  projectId: "booklibrary-b8a60",
  storageBucket: "booklibrary-b8a60.firebasestorage.app",
  messagingSenderId: "843865551678",
  appId: "1:843865551678:web:e461f358533ec8285ef26f"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);