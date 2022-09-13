import React from 'react'
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Provider } from 'react-native-paper'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { theme } from '../../core/theme'
import Ionicons from 'react-native-vector-icons/Ionicons'
import ProfilePicture from 'react-native-profile-picture'
import {
    EditEvent,
    Scanner,
    Statistiques,
    MainUsers
} from './OfficePromoteur'
import BackButton from '../../components/BackButton';

const tab = createBottomTabNavigator();

const entreprise = 'Nobisoft'

export default function MainPromoteur(){
    return(
    <Provider theme={theme}>
        <tab.Navigator
            initialRouteName="EditEvent"
            screenOptions={({route}) => ({
                tabBarIcon: ({ focused, color, size}) => {
                    let iconName;

                    switch (route.name) {
                        case 'EditEvent':
                            iconName = focused ? 'create' : 'create-outline'
                            break;
                        case 'Statistiques':
                            iconName = focused ? 'stats-chart' : 'stats-chart-outline'
                            break;
                        case 'Scanner':
                            iconName = focused ? 'qr-code' : 'qr-code-outline'
                            break;
                        case 'MainUsers':
                            iconName = focused ? 'people' : 'people-outline'
                            break;
                    }
                    return <Ionicons name={iconName} size={size} color={color} />;
                },
                headerStyle: {
                  backgroundColor: '#00A6DB',
                  height: Platform.OS === 'ios' ? 115: 85,
                },
                headerTitle: '',
                headerRight: () => {
                  return (
                  <View style={styles.container}>
                    <Text style={styles.text}>{entreprise}</Text>
                    <View>
                      <ProfilePicture
                      isPicture={false}
                      backgroundColor = "#D9D9D9"
                      user={entreprise}
                      shape='circle'
                      />
                      <TouchableOpacity 
                      onPress={() => {console.log('bonjour')}}
                      >
                        <Ionicons style={styles.camera} name='camera' size={20}/>
                      </TouchableOpacity>
                    </View>
                  </View>
                )},
                headerLeft: ({navigation}) => {
                  return (
                    <TouchableOpacity 
                      onPress={() => {console.log('EditEvent')}}
                      >
                      <View style={styles.backMenu}>
                        <View>
                          <Ionicons name='arrow-back' color={'#fff'} size={20}/>
                        </View>
                        <Text style={styles.text}>Menu</Text>
                      </View>
                    </TouchableOpacity>
                  )
                }
            })
            }
            >
            <tab.Screen name="EditEvent" component={EditEvent} />
            <tab.Screen name="Statistiques" component={Statistiques} />
            <tab.Screen name="Scanner" component={Scanner} />
            <tab.Screen name="MainUsers" component={MainUsers} />
        </tab.Navigator>
    </Provider>
    )
}

const styles = StyleSheet.create({
  container: {
      margin: 20,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center'
  },
  text: {
    fontSize: 15,
    color: 'white',
    marginRight: 10,
    fontFamily: 'Inter',
    lineHeight: 19,
  },
  camera: {
    position: 'absolute',
    bottom: 0,
    right: 0
  },
  backMenu: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  }
})