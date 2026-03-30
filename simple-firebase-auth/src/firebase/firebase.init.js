// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB9AaQCiIYjCvHHMFKYzIXbqJdfbrhBOPI",
  authDomain: "simple-firebase-auth-cc0d3.firebaseapp.com",
  projectId: "simple-firebase-auth-cc0d3",
  storageBucket: "simple-firebase-auth-cc0d3.firebasestorage.app",
  messagingSenderId: "648316048399",
  appId: "1:648316048399:web:73ac395cc5df13e15a7f7a",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
