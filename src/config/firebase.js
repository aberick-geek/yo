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
  apiKey: "AIzaSyDL3s-k1BkGvQ0jWCrF3NN29nuR_OUs9N8",
  authDomain: "database-projet-yo.firebaseapp.com",
  projectId: "database-projet-yo",
  storageBucket: "database-projet-yo.appspot.com",
  messagingSenderId: "765016791714",
  appId: "1:765016791714:web:ca02d3d1124e7ce6f115fb",
  measurementId: "G-0JS1SJS7NK",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Cloud Firestore and get a reference to the service
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);
const database = getDatabase(app)

export { db, database, auth, storage, ref, uploadBytes, uploadBytesResumable, getDownloadURL }