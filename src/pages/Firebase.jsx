// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDa6wMeKS1BzZwPaAOzzCGSVOEblRlU70c",
  authDomain: "authbo911.firebaseapp.com",
  projectId: "authbo911",
  storageBucket: "authbo911.firebasestorage.app",
  messagingSenderId: "387591527192",
  appId: "1:387591527192:web:516c8246f8448d43949c6d",
  measurementId: "G-RTGTPZFV15"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export default app;