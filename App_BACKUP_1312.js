import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { collection, addDoc } from "firebase/firestore"; 
import { db } from './config/firebase';

export default function App() {
  try {
    const docRef = await addDoc(collection(db, "users"), {
      first: "Ada",
      last: "Lovelace",
      born: 1815
    });
    console.log("Document written with ID: ", docRef.id);
  } catch (e) {
    console.error("Error adding document: ", e);
  }

  return (
    <View style={styles.container}>
<<<<<<< HEAD
      <Text>Open up App.js to start working on your first app!</Text>
=======
      <Text>Open up App.js to start working on your app!qvchbsnjbcbjzbhjcbjs</Text>
>>>>>>> 4c8f203f694d0a09901b25d9b71d6f250cc83872
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
