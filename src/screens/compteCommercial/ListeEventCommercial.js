import { useNavigation, useIsFocused } from '@react-navigation/native'
import React, { useEffect, useState } from 'react'
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Platform,
  TextInput,
  KeyboardAvoidingView,
  Alert
} from 'react-native'
import ListEmpty from '../../components/ListEmpty'
import TextInputCustom from "../../components/TextInput";
import ListObject from '../../components/ListObject'
import Bottombutton from '../../components/Bottombutton'
import Background from '../../components/Background'
import Header from '../../components/Header'
import Ionicons from 'react-native-vector-icons/FontAwesome5';
import {validatorInput} from '../../helpers/validatorInputEmpty'
import { BottomSheet } from 'react-native-btr';
import Button from "../../components/Button";
import Loading from '../../components/loading'
import { insertDoc, checkDocCond, selectSubCol, checkDocConds, selectDoc, selectSubDoc, updateDocument } from "../../helpers/request";
import { db } from "../../config/firebase";


export default function ListeEvent({ navigation,route }) {
  const isFocused = useIsFocused()
  const IdCommercial = route.params.Id
  const [visible, setVisible] = useState(false);
  const [linkLoading, setLinkLoading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [refresh, setRefresh] = useState(true);
  const [linkCommercial, setLinkCommercial] = useState({ value: '', error: '' });

  const [data, setData] = useState([])
  const [dataFilter, setDataFilter] = useState(data)
  const search = (text) => {
    setDataFilter(
      data.filter((i) => i.NomEvenement.toLowerCase().includes(text.toLowerCase()))
    )
  }
  useEffect(()=>{
    setLoading(true)
    const list = []
    checkDocConds(db, 'Tokens', 'IdCommercial',IdCommercial,'status','accept').then((resultats)=>{
      if(resultats.length == 0 ) {
        setLoading(false)
      }
        resultats.forEach((result, index)=>{
          selectSubCol(db,'Promoteurs',result.data().IdPromoteur,'evenement').then((res)=>{
            if(res.length == 0){
              setLoading(false)
            }
            res.forEach((element, index)=> {
              if(element[0].id == result.data().IdEvenement){
                list.push(element[0])
              }
            })
            if(index == resultats.length - 1){
              setLoading(false)
              setData(list)
              setDataFilter(list)
            }
          }).catch((e)=>{
            console.log(e)
            setLoading(false)
          })
        })
    }).catch((e)=>{
      console.log(e)
      setLoading(false)
    })
},[isFocused,refresh])
  const toggleBottomNavigationView = () => {
    //Toggling the visibility state of the bottom sheet
    setVisible(!visible);
  };

  const joinEvent = () => {
    setLinkLoading(true)
    const linkError = validatorInput(linkCommercial.value, "vous devez entrez un lien d'évènement")
    if(linkError){
      setLinkCommercial({ ...linkCommercial, error: linkError })
      setLinkLoading(false)
    }else{
      selectDoc(db,'Tokens',linkCommercial.value).then((results)=>{
        if(!results){
          setLinkLoading(false)
          Alert.alert("Attention !!!","vérifié le lien que vous avez entré il est incorrect ou bien il ne vous est pas attribué")
        }else{
          if(results.valide){
            switch (results.status) {
              case "wait":
                selectSubDoc(db,'Promoteurs','évènement trouver',results.IdPromoteur,'evenement',results.IdEvenement).then((evenement)=>{
                  setLinkLoading(false)
                  Alert.alert("Attention !!!", "voulez vraiment joindre l'évènement '"+evenement.NomEvenement+"' ?","",[
                  {text: 'Non', onPress: ()=>console.log('annuler')},
                  {text: 'Oui', onPress: ()=>{
                    updateDocument(db, 'Tokens', linkCommercial.value, {status: "accept", IdCommercial: IdCommercial} , "vous faites maintenant parti de l'évènement "+evenement.NomEvenement+" en tantque commercial").then(()=>{
                      setRefresh(!refresh)
                    })
                  }}
                ])
                setLinkCommercial({value: '', error: ''})
                }).catch((e)=>{
                  setLinkLoading(false)
                  console.log(e)
                })
                break;
              case "accept":
                setLinkLoading(false)
                Alert.alert("Attention !!!","vous faites déjà parti de cette évènement")
                setLinkCommercial({value: '', error: ''})
                break;
              case "blocked":
                setLinkLoading(false)
                Alert.alert("Attention !!!","ce lien n'est plus valide")
                setLinkCommercial({value: '', error: ''})
                break;
              default:
                setLinkLoading(false)
                setLinkCommercial({value: '', error: ''})
                console.log("situation inattendu")
                break;
            }
          }else{
            setLinkLoading(false)
            Alert.alert("Attention !!!","le lien avec lequel vous tenté d'accédé n'est plus valide")
          }
        }
      })
    }
  }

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
          <TouchableOpacity style={{ width:30, marginTop: Platform.OS === 'android' ? 5 : 5 }} onPress={()=> navigation.navigate('OptionAccountCommercial')}>
              <Ionicons name={'cog'} color={'black'} style={{alignSelf: 'flex-end'}} size={22} />
            </TouchableOpacity>
        </View>
        
      </View>
    ),
  })

  return (
    <KeyboardAvoidingView>
      <View style={styles.ScrollView}>
        {!loading ?
        <View>
          <View style={styles.render}>
            <View style={styles.renderList}>
              <ScrollView>
                {dataFilter.length == 0 ? 
                  <ListEmpty subject="Joindre un évènement pour continuer" addSubject /> : <ListObject Data={dataFilter} navigator={navigation} screen={'MainEventCommercial'} params={IdCommercial} />}
              </ScrollView>
            </View>
          </View>
          <View style={styles.bottomView}>
            <Bottombutton style={styles.bottombutton} subject={'joindre un évènement'} onPress={() => toggleBottomNavigationView()} />           
          </View>
        </View>:
        <Loading />
        }
        <BottomSheet
            visible={visible}
            //setting the visibility state of the bottom shee
            onBackButtonPress={toggleBottomNavigationView}
            //Toggling the visibility state on the click of the back botton
            onBackdropPress={toggleBottomNavigationView}
            //Toggling the visibility state on the clicking out side of the sheet
        >
          <View style={styles.bottomCreateCommercial}>
              <View style={styles.bottomHeader}>
                  <Text style={styles.bottomHeaderText}>Joindre un évènement</Text>
              </View>
              <View style={styles.bottomBody}>
                  <TextInputCustom
                      label="Lien de participation"
                      style={styles.inputText}
                      blurOnSubmit={true}
                      value = {linkCommercial.value}
                      error={!!linkCommercial.error}
                      errorText={linkCommercial.error}
                      autoCapitalize="none"
                      onChangeText={(text) => setLinkCommercial({ value: text, error: '' })}
                  />
                  {linkLoading ?
                      (<View style={styles.linkLoading}>
                          <Loading />
                      </View>):
                      null
                    }
                  <Button mode="contained" onPress={() => { joinEvent() }}>
                      joindre l'évènement
                  </Button>
              </View>
          </View>
        </BottomSheet>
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
  bottomCreateCommercial: {
    height: '39%',
    backgroundColor: 'white',
    borderTopRightRadius: 10,
    borderTopLeftRadius: 10,
    paddingHorizontal: 10,
    alignItems: 'center'
  },
  bottomHeader: {
      height: '20%',
      width: '80%',
      borderBottomColor: '#DADADA',
      borderBottomWidth: 1,
      marginHorizontal: 10,
      justifyContent: 'center',
      alignItems: 'center'
  },
  bottomHeaderText: {
      fontSize: 20,
      fontWeight: '500',
      color: 'gray',
  },
  bottomBody: {
      alignItems: 'center',
      width: '100%',
      marginTop: 10
  },
  inputText: {
    width: Platform.OS === 'ios' ? '100%' : '100%',
    height: 40
  },
  linkLoading: {
    height: 60
  }

})
