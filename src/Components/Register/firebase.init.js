// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAMuwZ68gC7AucnKMfzOgGS17LC1Aud7l4",
  authDomain: "email-password-auth-b4c5b.firebaseapp.com",
  projectId: "email-password-auth-b4c5b",
  storageBucket: "email-password-auth-b4c5b.firebasestorage.app",
  messagingSenderId: "1000917627150",
  appId: "1:1000917627150:web:ad79299e3f88f96116e75f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);