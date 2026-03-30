// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
//danger: DO ot share with anyone
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA0iqkRxozwzLJZUB0EaYfyadRllArEQs0",
  authDomain: "email-password-auth-d0ab3.firebaseapp.com",
  projectId: "email-password-auth-d0ab3",
  storageBucket: "email-password-auth-d0ab3.firebasestorage.app",
  messagingSenderId: "419372697216",
  appId: "1:419372697216:web:385f81a1b2d1ad2a040865",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
