import { getAuth } from "firebase/auth";
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAx7SxB9T89BZv3N3LFGvhT6ElKqvqurGg",
  authDomain: "simple-dimple-auth-2c281.firebaseapp.com",
  projectId: "simple-dimple-auth-2c281",
  storageBucket: "simple-dimple-auth-2c281.firebasestorage.app",
  messagingSenderId: "885849695517",
  appId: "1:885849695517:web:97b55b499bbc37a3b1adf4",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
