import firebase from 'firebase/compat/app'
import 'firebase/compat/auth'
import 'firebase/compat/firestore'
import 'firebase/compat/storage'

const firebaseConfig = {
    apiKey: "AIzaSyDL3s-k1BkGvQ0jWCrF3NN29nuR_OUs9N8",
    authDomain: "database-projet-yo.firebaseapp.com",
    projectId: "database-projet-yo",
    storageBucket: "database-projet-yo.appspot.com",
    messagingSenderId: "765016791714",
    appId: "1:765016791714:web:ca02d3d1124e7ce6f115fb",
    measurementId: "G-0JS1SJS7NK"
}

if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig)
}

export { firebase }