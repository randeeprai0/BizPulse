import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCQhPetXU-woL1QSMfSb-WSVypaFq4fDWE",
  authDomain: "bizpulse-3c95f.firebaseapp.com",
  projectId: "bizpulse-3c95f",
  storageBucket: "bizpulse-3c95f.firebasestorage.app",
  messagingSenderId: "353240198213",
  appId: "1:353240198213:web:1541b7ad6631f76ebd872c",
  measurementId: "G-7G08ENR4N8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Services
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
