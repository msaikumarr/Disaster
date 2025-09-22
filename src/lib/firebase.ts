import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAWibNCBHp8wEW7Puk3_vL84EBIX7MPWlc",
  authDomain: "disaster-5b3b0.firebaseapp.com",
  projectId: "disaster-5b3b0",
  storageBucket: "disaster-5b3b0.firebasestorage.app",
  messagingSenderId: "549592340742",
  appId: "1:549592340742:web:f6060017976dce09896687",
  measurementId: "G-7B9C62LHXB"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
// Only initialize analytics on the client (browser)
export const analytics = (typeof window !== "undefined") ? getAnalytics(app) : undefined;
export const db = getFirestore(app);