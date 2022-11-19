import React, { useState, useEffect } from 'react'
import { View, Text, StyleSheet, Platform, TouchableOpacity,Alert,Image, Dimensions } from 'react-native'
import { Provider } from 'react-native-paper'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { useNavigation } from '@react-navigation/native'
import { theme } from '../../core/theme'
import { EditEvent, Scanner, Statistiques, MainUsers } from './OfficePromoteur'
import { imagesPicker } from '../../helpers/imagesPicker'
import { upload } from '../../helpers/uploadePicture'
import { selectDoc, selectSubDoc, updateDocument } from '../../helpers/request'
import { db, getDownloadURL } from '../../config/firebase'
import Loading from '../../components/loading'

const tab = createBottomTabNavigator()
const Width = Dimensions.get('window').width

export default function MainPromoteurEvent({ route }) {
  const [eventName, setEventName] = useState('');
  const [scan, setScan] = useState(false);
  const [entreprise, setEntreprise] = useState('')
  const IDEvent = route.params.ItemsId
  const IDPromoteur = route.params.Id
  const Ability = route.params.Ability
  const [isPicture, setIsPicture] = useState(false)
  const [loading, setLoading] = useState(false)
  const [profil, setProfil] = useState('')
  useEffect(()=>{
    selectDoc(db,'Promoteurs',IDPromoteur).then((promoteur)=>{
      selectSubDoc(db,'Promoteurs','evenement trouvé',IDPromoteur, 'evenement',IDEvent)
      .then((doc)=>{
        setEventName(doc.NomEvenement)
        setEntreprise(promoteur.Nom_Entreprise)
        setProfil(promoteur.Profil)
        setLoading(true)
      })
      .catch((e)=>console.log('Erreur: ', e))
      setEventName('évènements')
      setEntreprise(promoteur.Nom_Entreprise)
      setProfil(promoteur.Profil)
      setLoading(true)
    }).catch((e)=>{console.log('Erreur: ', e)})
  },[])
  const navigateur = useNavigation()
  navigateur.setOptions({
    headerStyle: {
      backgroundColor: '#00A6DB',
      height: Platform.OS === 'ios' ? 115 : 85,
    },
    headerLeft: () => {
      return (
        <TouchableOpacity onPress={()=> navigateur.goBack()}>
          <View style={{flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center' , width: Width*0.5}}>
              <Ionicons name='chevron-back-sharp' size={22} color={'white'} />
              <Text numberOfLines={1} style={{fontSize: 20, color: 'white'}}>{eventName}</Text>
          </View>
        </TouchableOpacity>
      )
    },
    headerTitle: '',
    headerRight: () => {
      return (
        <View style={styles.container}>
          <Text numberOfLines={2} style={styles.text}>{entreprise}</Text>
          {loading ?
          (<View>
            <Image 
            style={styles.profil}
              source={{uri: profil}}
            />
            <TouchableOpacity
              onPress={() => {
                imagesPicker('profils/','Votre profil a été mise a jour').then((image)=>{
                  if(image){
                    setLoading(false)
                    upload('profils/',image,"l'images a bien été ajuter a la galerie").then((picture)=>{
                      getDownloadURL(picture.ref).then((img)=>{
                        updateDocument(db,'Promoteurs',IDPromoteur,{Profil: img},'votre Profil a bien été mise a jour').then(()=>{
                        setProfil(img)
                        setLoading(true)
                      }).catch((e)=>{
                        setLoading(true)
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
        initialRouteName="Statistiques"
        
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
            if(!scan) setScan(true)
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
          tabBarLabel: 'Scanner'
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
    justifyContent: 'flex-end',
    alignItems: 'center',
    width: Width*0.35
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
