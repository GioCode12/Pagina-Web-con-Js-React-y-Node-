// Import the functions you need from the SDKs you need

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
// firebase22110155.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDaGAtzlVYcgvUXDK5eayIGuxlD2SABfNs",
  authDomain: "practica-1-6ecad.firebaseapp.com",
  projectId: "practica-1-6ecad",
  storageBucket: "practica-1-6ecad.appspot.com",
  messagingSenderId: "483164966967",
  appId: "1:483164966967:web:9256d335a798adcce3afb2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };