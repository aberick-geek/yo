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
  KeyboardAvoidingView,
  ActivityIndicator,
  SafeAreaView,
  Alert
} from 'react-native'
import ListEmpty from '../../components/ListEmpty'
import ListObject from '../../components/ListObject'
import Bottombutton from '../../components/Bottombutton'
import Header from '../../components/Header'
import Ionicons from 'react-native-vector-icons/FontAwesome5';
import IoniconsDesign from 'react-native-vector-icons/AntDesign';
import { db } from '../../config/firebase'
import { selectDoc, selectSubCol, updateDocument } from '../../helpers/request'
import { useIsFocused } from '@react-navigation/native';
import Loading from '../../components/loading'
import { Badge } from 'react-native-paper';
import { theme } from '../../core/theme'
import { onSnapshot, doc } from 'firebase/firestore'


export default function ListeEvent({  route, navigation }) {
  const isFocused = useIsFocused();
  const [isRefresh, setIsRefresh] = useState(true);
  const IdPromoteur = route.params.Id
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [change, setChange] = useState(true);
  useEffect(()=>{
    setLoading(true)
    const list = []
    selectSubCol(db,'Promoteurs',IdPromoteur,"evenement").then((result)=> {
      result.forEach((elt, index)=> {
        if(elt[0].status !== 'supprimé'){
          list.push(elt[0])
        }
        if(index === result.length - 1){
          return setData(list)
        }
      })
      setLoading(false)
    })
  },[isFocused, isRefresh])
  useEffect(()=>{
    onSnapshot(doc(db,'Promoteurs',IdPromoteur), (document) => {
      console.log('les changements on été opérés avec success')
      selectDoc(db,'Promoteurs',IdPromoteur).then((doc)=>{
        if(doc.alertStatus){
          switch (doc.status) {
            case 'rejété':
                Alert.alert('Information !!!',"Votre compte a été rejété pour : " + doc.motifReject , [
                  {
                    text: 'ne plus afficher', onPress: () => {
                      updateDocument(db,'Promoteurs',IdPromoteur,{alertStatus: false}, 'vous ne receverez plus cette notification')
                    },
                    style: 'cancel'
                  },
                  {
                    text: 'Ok'
                  }
                ])
              break;
            case 'en attente de validation':
              Alert.alert('Information !!!',"Votre compte est encore en attente de validation n'hésiter pas a nous contacté au besoin " , [
                {
                  text: 'ne plus afficher', onPress: () => {
                    updateDocument(db,'Promoteurs',IdPromoteur,{alertStatus: false}, 'vous ne receverez plus cette notification')
                  },
                  style: 'cancel'
                },
                {
                  text: 'Ok'
                }
              ])
            break
            case 'validé':
                Alert.alert('Information !!!', "Votre compte a été validé vous pouvez dés a present publier des évènements",[
                  {
                    text: 'Compris', onPress: () => {
                      updateDocument(db,'Promoteurs',IdPromoteur,{alertStatus: false}, "Cette notification ne s'affichera plus")
                    }
                  }
                ])
              break
            default:
              console.log('situation inattendu')
              break;
          }
        }
      })
    })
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
        <Ionicons name='redo' size={20} color={theme.colors.primary} onPress={()=>{
          setIsRefresh(!isRefresh)
        }}/>
        <Header>évents</Header>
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
          <TouchableOpacity style={{ width:30, marginTop: Platform.OS === 'android' ? 5 : 5 }} onPress={()=> navigation.navigate('OptionAccountPromoteur', {Id: IdPromoteur} )}>
            <Ionicons name={'cog'} color={'#00A6DB'} style={{alignSelf: 'flex-end'}} size={22} />
          </TouchableOpacity>
        </View>
      </View>
    ),
  })

  return (
    <KeyboardAvoidingView>
      {!loading ?
      <View style={styles.ScrollView}>
        <View style={styles.render}>
          <View style={styles.renderList}>
            <ScrollView>
              {dataFilter.length == 0 ? 
                <ListEmpty subject="Ajouter un évènement pour continuer" addSubject /> : (
                    <SafeAreaView style={styles.containers}>
                      {
                        dataFilter.map((item, index) => (
                          <TouchableOpacity key={item.id} onPress={() => {
                            navigation.navigate('MainEvent', {
                              ItemsId: item.id,
                              Ability: true
                            })
                          }
                          }>
                            <View style={styles.itemContainer}>
                              <View style={styles.itemRender}>
                                <View>
                                  <Text numberOfLines={1} style={styles.title}>{item.NomEvenement}</Text>
                                </View>
                                <View>
                                  {
                                    item.status === 'publié' ?
                                    (<View style={{width: '100%',flexDirection: 'row'}}><Badge style={{backgroundColor: 'green'}} size={10} /><Text numberOfLines={1} style={styles.subtitle}>publié {item.Date_Publication}</Text></View>):
                                      item.status === 'archivé' ?
                                      (<View style={{width: '100%',flexDirection: 'row'}}><Badge style={{backgroundColor: '#F1C40F'}} size={10} /><Text numberOfLines={1} style={styles.subtitle}>archivé {item.Date_Archivage}</Text></View>):
                                      (<View style={{width: '100%',flexDirection: 'row'}}><Badge style={{backgroundColor: '#00A6DB'}} size={10} /><Text numberOfLines={1} style={styles.subtitle}>en  création dépuis {item.Date_Creation}</Text></View>)
                                  }
                                </View>
                              </View>
                              <View style={styles.ChevronIcon}>
                                <IoniconsDesign name='right' size={20} color={'gray'} />
                              </View>
                            </View>
                          </TouchableOpacity>
                        ))
                      }
                    </SafeAreaView>
                //<ListObject Data={dataFilter} navigator={navigation} screen={'MainEvent'} />
                )}
            </ScrollView>
          </View>
        </View>
        <View style={styles.bottomView}>
          <Bottombutton style={styles.bottombutton} subject={'Ajouter évènement'} onPress={() => navigation.navigate('MainEvent',{screen: 'EditEvent',params: {Ability: false}})} />
        </View>
      </View>:
      <Loading />
      }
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
    marginRight: Platform.OS === 'ios' ? 20 : 20,
    flexDirection: 'row',
    alignItems: "center",
    justifyContent: "space-around",
    width: '100%',
    paddingLeft: 5
  },
  headerRight: {
    flexDirection: "row",
    paddingRight: 7,
  },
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
    marginLeft: 15,
    marginRight: 5,
    paddingLeft: 5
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
    marginLeft: 5
  }
})
