// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBZttXInnVY5vvpdqnoH8-RFNGc8fvWUlA",
  authDomain: "react-firebase-auth-b2283.firebaseapp.com",
  projectId: "react-firebase-auth-b2283",
  storageBucket: "react-firebase-auth-b2283.firebasestorage.app",
  messagingSenderId: "132647463133",
  appId: "1:132647463133:web:0b3f8cac155e843d265334",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
