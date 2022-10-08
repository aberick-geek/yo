import React, { useState, useEffect } from 'react'
import { View, Text, StyleSheet, Platform, TouchableOpacity, Image } from 'react-native'
import { Provider } from 'react-native-paper'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import Ionicons from 'react-native-vector-icons/Ionicons'
import ProfilePicture from 'react-native-profile-picture'
import { useNavigation } from '@react-navigation/native'
import { theme } from '../../core/theme'
import { Scanner, MainUsers } from './OfficeCommercial'
import { imagePicker } from "../../helpers/ImagePicker";
import { imagesPicker } from '../../helpers/imagesPicker'
import Loading from '../../components/loading'
import { upload } from '../../helpers/uploadePicture'
import { selectDoc } from '../../helpers/request'
import { updateDocument } from '../../helpers/request'
import { getDownloadURL } from 'firebase/storage'
import { db } from '../../config/firebase'

const tab = createBottomTabNavigator()

export default function MainCommercialEvent({ route }) {
  const IDEvent = route.params.ItemsId
  const IDCommercial = route.params.Id
  const Ability = route.params.Ability
  const [isPicture, setIsPicture] = useState(false)
  const [profil, setProfil] = useState('')
  const [loading, setLoading] = useState(false)
  const [nomCommercial, setNomCommercial] = useState('')
  const navigateur = useNavigation()

  useEffect(()=>{
    selectDoc(db,'Commercial',IDCommercial).then((commercial)=>{
      setNomCommercial(commercial.Nom)
      setProfil(commercial.Profil)
      setLoading(true)
    }).catch((e)=>{console.log(e)})
  },[])

  navigateur.setOptions({
    headerStyle: {
      backgroundColor: '#00A6DB',
      height: Platform.OS === 'ios' ? 115 : 85,
    },
    headerTitle: '',
    headerRight: () => {
      return (
        <View style={styles.container}>
          <Text style={styles.text}>{nomCommercial}</Text>
          {loading ?
          (<View>
            <Image 
            style={styles.profil}
              source={{uri: profil}}
            />
            <TouchableOpacity
              onPress={() => {
                imagesPicker('profils_commercials/','Votre profil a été mise a jour').then((image)=>{
                  if(image){
                    setLoading(false)
                    upload('profils_commercials/',image,"l'images a bien été ajuter a la galerie").then((picture)=>{
                      getDownloadURL(picture.ref).then((img)=>{
                        updateDocument(db,'Commercial',IDCommercial,{Profil: img},'votre Profil a bien été mise a jour').then(()=>{
                        setProfil(img)
                        setLoading(true)
                      }).catch((e)=>{
                        setLoading(false)
                        console.log(e)
                      })
                    })
                  })
                } else{
                    console.log('aucune image selectionné')
                  }
                }).catch((e)=>Alert.alert(e))
              }}
            >
              <Ionicons style={styles.camera} name="camera-sharp" color={'#fff'} size={20} />
            </TouchableOpacity>
          </View>):
          <Loading col={true}/>
          }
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
          tabBarInactiveTintColor: Ability ? 'gray' : '#ecedee'
        })}
      >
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
        component={Scanner} />
        <tab.Screen name="MainUsers"
        listeners={{
          tabPress: e => {
            if(!Ability) e.preventDefault();
          },
        }}
        options={{
          Title: 'Visiteurs',
          tabBarLabel: 'Visiteurs',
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
    bottom: -2,
    right: -10,
  },
  backMenu: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profil: {
    height: Platform.OS==='android'? 50: 50,
    width: Platform.OS==='android'? 50: 50,
    borderRadius: Platform.OS==='android'? 50: 50
  },
})
