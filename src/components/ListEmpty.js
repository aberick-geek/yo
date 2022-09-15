import Ionicons from 'react-native-vector-icons/Ionicons';
import React, { useState } from "react";
import { 
  View,
  Text,
  ScrollView,
  Image,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Platform,

 } from "react-native";

export default function ListEmpty ({subject, addSubject, setAddSubject}){
  return(
    <View style={styles.container}>         
      <View style={styles.center}>
          <Ionicons name='alert-circle-outline' size={100} color ="#00A6DB" style={styles.icon}/>
      </View>        
      <View>
        <Text style={styles.styletext}>
          Aucun {subject} ajouté
        </Text>
      </View>
      {addSubject ? (
      <View>
        <View>
          <Text>
            Veuillez ajouter un {subject} pour continuer
          </Text>
        </View>
        <View style={styles.bottombutton}>
            <TouchableOpacity onPress={()=>{setAddSubject()}}>
              <Text style={styles.Add_event}>+ Ajouter un {subject}</Text>
            </TouchableOpacity>
        </View>
      </View>
      ): (<Text>Bonsoir</Text>)}
    </View>
  )
}

const styles = StyleSheet.create({
  center: {
    marginTop: Platform.OS=== 'android'? 100:300,
  },
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
  },
  styletext: {
    fontSize: Platform.OS=== 'android'? 13:18,
  },

  bottombutton:{
    marginBottom: 0,
    borderBottomColor: "#00A6DB",
    borderBottomWidth: 1,
    width: 280,
    justifyContent: "center",
    alignItems: "center",

  },
 
  Add_event: {
    height: 25,
    marginBottom: 10,
    color: "#00A6DB",
    marginTop: Platform.OS=== 'android'? 230:300,
    fontSize: Platform.OS=== "android"? 15:20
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