// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBPWEHqZ5t6_L1SSgbaqJDBLn4-jlWcI8M",
  authDomain: "desiqna-foodappp.firebaseapp.com",
  databaseURL: "https://desiqna-foodappp-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "desiqna-foodappp",
  storageBucket: "desiqna-foodappp.firebasestorage.app",
  messagingSenderId: "1098347883602",
  appId: "1:1098347883602:web:113e573c08b946a82d038b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app;