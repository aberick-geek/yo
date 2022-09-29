import React, { useState } from 'react'
import { View, Text, StyleSheet, Platform, TouchableOpacity } from 'react-native'
import { Provider } from 'react-native-paper'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import Ionicons from 'react-native-vector-icons/Ionicons'
import ProfilePicture from 'react-native-profile-picture'
import { useNavigation } from '@react-navigation/native'
import { theme } from '../../core/theme'
import { EditEvent, Scanner, Statistiques, MainUsers } from './OfficePromoteur'
import { imagePicker } from "../../helpers/ImagePicker";

const tab = createBottomTabNavigator()

const entreprise = 'Nobisoft'

export default function MainPromoteurEvent({ route }) {
  const IDEvent = route.params.ItemsId
  const IDPromoteur = route.params.Id
  const Ability = route.params.Ability
  const [isPicture, setIsPicture] = useState(false)
  const [profil, setProfil] = useState('')
  const navigateur = useNavigation()
  navigateur.setOptions({
    headerStyle: {
      backgroundColor: '#00A6DB',
      height: Platform.OS === 'ios' ? 115 : 85,
    },
    headerTitle: '',
    headerRight: () => {
      return (
        <View style={styles.container}>
          <Text style={styles.text}>{entreprise}</Text>
          <View>
            <ProfilePicture
              isPicture={isPicture}
              requirePicture={require("../../assets/Project.jpg")}
              backgroundColor="#D9D9D9"
              user={entreprise}
              shape="circle"
            />
            <TouchableOpacity
              onPress={async () => {
                let image = await imagePicker('profils/','Votre profil a été mise a jour')
                setProfil(image)
                console.log(profil)
                setIsPicture(true)
              }}
            >
              <Ionicons style={styles.camera} name="camera-sharp" color={'gray'} size={20} />
            </TouchableOpacity>
          </View>
        </View>
      )
    },
  })
  return (
    <Provider theme={theme}>
      <tab.Navigator
        initialRouteName="EditEvent"
        
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName
            let Resize = focused ? (Platform.OS === 'ios' ? 30 : 25) : 20

            switch (route.name) {
              case 'EditEvent':
                iconName = focused ? 'create' : 'create-outline'
                break
              case 'Statistiques':
                iconName = focused ? 'stats-chart' : 'stats-chart-outline'
                break
              case 'Scanner':
                iconName = focused ? 'qr-code' : 'qr-code-outline'
                break
              case 'MainUsers':
                iconName = focused ? 'people' : 'people-outline'
                break
              default:
                iconName = focused ? 'people' : 'people-outline'
                break;
            }
            return <Ionicons name={iconName} size={Resize} color={color} />
          },
          headerShown: false,
          tabBarActiveTintColor: '#00A6DB',
          tabBarInactiveTintColor: Ability ? 'gray' : '#ecedee',
        })}
      >
        <tab.Screen name="EditEvent" component={EditEvent} 
        options={{
          Title: 'Editer',
          tabBarLabel: 'Editer',
        }}
        initialParams={{ 
          Ability: Ability,
          IdEvenement: IDEvent,
          IdPromoteur: IDPromoteur
        }}
        />
        <tab.Screen name="Statistiques"
        listeners={{
          tabPress: e => {
            if(!Ability) e.preventDefault();
          },
        }}
        options={{
          Title: 'Statistiques',
          tabBarLabel: 'Statistiques',
        }} 
        initialParams={{ 
          Ability: Ability,
          IdEvenement: IDEvent,
          IdPromoteur: IDPromoteur
        }}
        component={Statistiques} />
        <tab.Screen name="Scanner"
        listeners={{
          tabPress: e => {
            if(!Ability) e.preventDefault();
          },
        }}
        options={{
          Title: 'Scanner',
          tabBarLabel: 'Scanner',
        }}
        initialParams={{ 
          Ability: Ability,
          IdEvenement: IDEvent,
          IdPromoteur: IDPromoteur
        }}
        component={Scanner} />
        <tab.Screen name="MainUsers"
        listeners={{
          tabPress: e => {
            if(!Ability) e.preventDefault();
          },
        }}
        options={{
          Title: 'Commercials',
          tabBarLabel: 'Commercials',
        }}
        initialParams={{ 
          Ability: Ability,
          IdEvenement: IDEvent,
          IdPromoteur: IDPromoteur
        }}
        component={MainUsers} />
      </tab.Navigator>
    </Provider>
  )
}

const styles = StyleSheet.create({
  container: {
    margin: 20,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: Platform.OS === 'ios' ? 25 : 15,
    fontWeight: '500',
    color: 'white',
    marginRight: 10,
    lineHeight: 25,
  },
  camera: {
    position: 'absolute',
    bottom: 0,
    right: 0,
  },
  backMenu: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
})
