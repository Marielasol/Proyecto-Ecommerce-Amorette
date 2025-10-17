
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAHLzB-8Bvmn6iHMHM8f0MdJ8frpj0UEK4",
  authDomain: "amorette-29180.firebaseapp.com",
  projectId: "amorette-29180",
  storageBucket: "amorette-29180.firebasestorage.app",
  messagingSenderId: "454137287240",
  appId: "1:454137287240:web:fe98211b9c501d2b9d3e7d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore (app);