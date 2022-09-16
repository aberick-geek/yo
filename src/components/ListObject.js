import React, {useState} from 'react'
import Ionicons from 'react-native-vector-icons/Ionicons';
import { 
    View,
    Text,
    ScrollView,
    Image,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    Platform,
    FlatList,
    SafeAreaView,
    StatusBar
   } from "react-native";

export default function ListEmpty ({ Data , navigator }){ 
    return(
        <SafeAreaView style={styles.containers}>
        {
          Data.map(item => (
            <TouchableOpacity key={item.id} onPress={()=>{
              navigator.navigate('MainEvent', {
              ItemsId: item.id
              })
            }
          }>
              <View style={styles.itemRender}>
                <View>
                  <Text style={styles.title}>{item.title}</Text>
                </View>
                <View>
                  <Text style={styles.subtitle}>{item.subtitle}</Text>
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
        lineHeight: 17
    },
    title: {
        fontSize: 20,
        fontWeight: "400",
        lineHeight: 20
    },
    itemRender:{
        height: 70,
        marginHorizontal: 20,
        borderBottomColor: "#00A6DB",
        borderBottomWidth: 1,
        justifyContent: "center",
        alignItems: 'flex-start',
        flexDirection: 'column',
        flex: 1
    },
})