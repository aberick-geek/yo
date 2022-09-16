import Ionicons from 'react-native-vector-icons/Ionicons';
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Platform,

} from "react-native";

export default function ListEmpty({ subject, addSubject }) {
  return (
    <View style={styles.container}>
      <View style={styles.center}>
        <Ionicons name='alert-circle-outline' size={100} color="#00A6DB" style={styles.icon} />
      </View>
      <View>
        <Text style={styles.styletext}>
          Aucun {subject} trouvé
        </Text>
      </View>
      {addSubject && (
        <View>
          <View>
            <Text>
              Veuillez ajouter un {subject} pour continuer
            </Text>
          </View>
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  center: {
    marginTop: Platform.OS === 'android' ? 100 : 300,
  },
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
  },
  styletext: {
    fontSize: Platform.OS === 'android' ? 13 : 18,
  },
  icon: {
    alignItems: "center",
    justifyContent: "center",
    transform: [
      { rotateY: "180deg" },
      { rotateZ: "180deg" }
    ]
  },
});