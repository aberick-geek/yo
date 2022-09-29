import { useNavigation } from '@react-navigation/native'
import React, { useEffect, useState } from 'react'
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Platform,
  KeyboardAvoidingView
} from 'react-native'
import ListEmpty from '../../components/ListEmpty'
import ListObject from '../../components/ListObject'
import Bottombutton from '../../components/Bottombutton'
import Background from '../../components/Background'
import Header from '../../components/Header'
import Ionicons from 'react-native-vector-icons/FontAwesome5';
import { db } from '../../config/firebase'
import { select, notification } from '../../helpers/request'
import { list } from 'firebase/storage'
import { addDoc, getDoc, getDocs, collection, doc, onSnapshot, updateDoc, query } from 'firebase/firestore'



export default function ListeEvent({  route, navigation }) {
  const IdPromoteur = route.params.Id
  const [data, setData] = useState([])
  useEffect(()=>{
    console.log(IdPromoteur)
    const list = []
    select(db,'Promoteurs',IdPromoteur).then(async (result)=> result.forEach((elt, index)=> {
        list.push(elt[0])
        if(index === result.length - 1){
          return setData(list)
        }
      }
    ))
    // const Collection = collection(db, 'Promoteurs');
    // const subcollections = collection(Collection,'X2EBGQBfUZ0rh8iWoxVx', 'evenement')
    // const q = query(subcollections)
    // const event = onSnapshot(q, (querySnapshot) => {
    //   //const result = querySnapshot.docs.map( (docRef) => [{id: docRef.id ,...docRef.data()}] )
    //   //setData(result)
    //   console.log('bonjour')
    // },(error) => console.log(error))
  },[])
  
  const [dataFilter, setDataFilter] = useState(data)
  const search = (text) => {
    setDataFilter(
      data.filter((i) => i.NomEvenement.toLowerCase().includes(text.toLowerCase()))
    )
  }
  useEffect(() => { setDataFilter(data) }, [data])
  const navigateur = useNavigation()
  navigateur.setOptions({
    headerLeft: () => (
      <View style={styles.leftTitle}>
        <Header>évènements</Header>
      </View>
    ),
    headerStyle: {
      height: Platform.OS === 'ios' ? 110 : 85,
    },
    headerTitle: '',
    headerRight: () => (
      <View style={styles.headerRight}>
      <View style={styles.searchBox}>
        <TextInput
          style={styles.search}
          onChangeText={(text) => {
            search(text)
          }}
          placeholder="rechercher..."
        />
      </View>
      <View> 
        <TouchableOpacity style={{ width:30, marginTop: Platform.OS === 'android' ? 10 : 5 }} onPress={()=> navigation.navigate('OptionAccountPromoteur')}>
            <Ionicons name={'cog'} color={'black'} style={{alignSelf: 'flex-end'}} size={22} />
          </TouchableOpacity>
      </View>
      </View>
    ),
  })

  return (
    <KeyboardAvoidingView>
      <View style={styles.ScrollView}>
        <View style={styles.render}>
          <View style={styles.renderList}>
            <ScrollView>
              {dataFilter.length == 0 ? 
                <ListEmpty subject="évènement" addSubject /> : <ListObject Data={dataFilter} navigator={navigation} screen={'MainEvent'} />}
            </ScrollView>
          </View>
        </View>
        <View style={styles.bottomView}>
          <Bottombutton style={styles.bottombutton} subject={'évènement'} onPress={() => navigation.navigate('MainEvent',{screen: 'EditEvent',params: {Ability: false}})} />
          
        </View>
      </View>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  ScrollView: {
    backgroundColor: 'white',
    height: '100%',
  },
  render: {
    height: Platform.OS === 'ios' ? '85%' : '90%',
  },
  renderList: {
    height: '100%',
  },
  bottombutton: {
    height: Platform.OS === 'ios' ? '5%' : '5%',
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 100 : 0,
    backgroundColor: 'white',
    paddingBottom: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomView: {
    justifyContent: 'center',
    padding: Platform.OS === 'android' ? 20 : 0
  },
  searchBox: {
    width: Platform.OS === 'ios' ? 210 : 170,
    paddingLeft: 10,
    backgroundColor: '#DADADA',
    marginRight: 0,
    borderRadius: 15
  },
  search: {
    height: Platform.OS === 'ios' ? 30 : 35,
  },
  leftTitle: {
    marginHorizontal: Platform.OS === 'ios' ? 20 : 20,
  },
  headerRight: {
    flexDirection: "row",
    paddingRight: 7,
  },
})
