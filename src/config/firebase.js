import firebase from 'firebase/compat/app'
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth"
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
  measurementId: "G-0JS1SJS7NK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Cloud Firestore and get a reference to the service
const db = getFirestore(app);
const auth = getAuth(app)
const analytics = getAnalytics(app);

export { db, auth, app, analytics }