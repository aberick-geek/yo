import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage, ref, uploadBytes, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import { getAuth } from "firebase/auth"
import { getDatabase } from "firebase/database";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBZdFLsyc0FwocjDADqU2z-HomqlaBiQQw",
  authDomain: "yo-by-nobisoft.firebaseapp.com",
  projectId: "yo-by-nobisoft",
  storageBucket: "yo-by-nobisoft.appspot.com",
  messagingSenderId: "881873361479",
  appId: "1:881873361479:web:3de8825ed34255df80ef62",
  measurementId: "G-Z0T2FJF7DE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Cloud Firestore and get a reference to the service
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);
const database = getDatabase(app)

export { db, database, auth, storage, ref, uploadBytes, uploadBytesResumable, getDownloadURL }