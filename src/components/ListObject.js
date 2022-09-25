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

export default function ListObject({ Data, navigator, screen }) {
  return (
    <SafeAreaView style={styles.containers}>
      {
        Data.map((item, index) => (
          <TouchableOpacity key={item.id} onPress={() => {
            navigator.navigate(screen, {
              ItemsId: item.id,
              Name: item.name,
              Ability: true
            })
            console.log(screen)
          }
          }>
            <View style={[styles.itemContainer, {
              borderBottomWidth: index==Data.length-1 ? 0 : 1,
            }]}>
              <View style={styles.itemRender}>
                <View>
                  <Text style={styles.title}>{item.title}</Text>
                </View>
                <View>
                  <Text style={styles.subtitle}>{item.subtitle}</Text>
                </View>
              </View>
              <View style={styles.ChevronIcon}>
                <Ionicons name='angle-right' size={20} color={'gray'} />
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
    marginTop: 15,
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
    borderBottomColor: "#00A6DB",
    marginHorizontal: 25,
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
    marginHorizontal: 10
  }
})