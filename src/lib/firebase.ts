
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "adminpanellite-2h9p4",
  "appId": "1:676695915271:web:22cb7ca413c474259723a2",
  "storageBucket": "adminpanellite-2h9p4.firebasestorage.app",
  "apiKey": "AIzaSyCF6mtp4qvwYTo2NbBH0YmsrDrVp00Sgek",
  "authDomain": "adminpanellite-2h9p4.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "676695915271"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore and get a reference to the service
const db = getFirestore(app);

export { db };

    