import React, { useState } from 'react'
import Ionicons from 'react-native-vector-icons/FontAwesome5';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  SafeAreaView,
} from "react-native";

export default function ListPeople({ Data, navigator }) {
  return (
    <SafeAreaView style={styles.containers}>
      {
        Data.map((item, index) => (
          <TouchableOpacity key={item.id} onPress={() => {
            navigator.navigate('MainEvent', {
              ItemsId: item.id,
              Name: item.name,
              Ability: true
            })
          }
          }>
            <View style={styles.itemContainer}>
              <View style={styles.ChevronIcon}>
                <Ionicons name='user-tie' size={35} color={'#DADADA'} />
              </View>
              <View style={styles.itemRender}>
                <View>
                  <Text style={styles.title}>{item.Nom}</Text>
                </View>
                <View>
                  <Text style={styles.subtitle}>ajouté {item.dateAjout}</Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        ))
      }
    </SafeAreaView>
  )
}
const styles = StyleSheet.create({
  containers: {
    flex: 1,
    paddingTop: 0,
    marginTop: 10,
    backgroundColor: 'white'
  },
  subtitle: {
    color: "#757272",
    fontSize: 15,
    fontWeight: "400",
    lineHeight: 17,
    marginLeft: 10
  },
  title: {
    fontSize: 20,
    fontWeight: "400",
    lineHeight: 20
  },
  itemContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginHorizontal: 5,
    paddingLeft: 10
  },
  itemRender: {
    height: 70,
    justifyContent: "center",
    alignItems: 'flex-start',
    flexDirection: 'column',
    flex: 1,
  },
  ChevronIcon: {
    justifyContent: 'center',
    alignItems: 'center',
    margin: 10,
    padding: 5,
    borderWidth: 1,
    borderRadius: 10,
    borderColor: 'gray'
  }
})