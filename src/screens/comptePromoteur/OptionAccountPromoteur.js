import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native";
import { Image, View, Text, StyleSheet, ImageBackground, TouchableOpacity,  Alert, TextInput, Pressable, Platform } from "react-native";
import Ionicons from 'react-native-vector-icons/FontAwesome5';
import React, {useEffect, useContext, useState, } from 'react';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { insertSubDoc, selectDoc, updateSubDoc , updateDocId, updateDocument} from '../../helpers/request';
import { emailValidator } from '../../helpers/emailValidator'
import { passwordValidator } from '../../helpers/passwordValidator'
import { nameValidator } from '../../helpers/nameValidator'
import { socialnameValidator } from '../../helpers/socialnameValidator'
import { phoneValidator } from '../../helpers/phoneValidator'
import { useNavigation } from '@react-navigation/native'
import { db } from '../../config/firebase'
import Loading from "../../components/loading";
import LoadingSize from "../../components/loadingSize";
import storage from '@firebase/storage';
import { onSnapshot, doc } from "firebase/firestore";

  const Separator = () => (
  <View style={styles.separator} />
  );

  export  function Button(props) {
    const { onPress, title = 'Save' } = props;
    return (
      <TouchableOpacity style={styles.button} onPress={onPress}>
        <Text style={styles.text}>{title}</Text>
      </TouchableOpacity>
    );
  }
  export  function Buttonn2(props) {
    const { onPress, title = 'Save' } = props;
    return (
      <TouchableOpacity style={styles.buttonn2} onPress={onPress}>
        <Text style={styles.text}>{title}</Text>
      </TouchableOpacity>
    );
  }
export default function OptionAccountPromoteur({route, navigation}) {
  const IdPromoteur = route.params.Id
  const [socialname, setsocialname] = useState({ value: '', error: '' })
  const [RCCM, setRCCM] = useState({ value: '', error:''})
  const [name, setName] = useState({ value: '', error: '' })
  const [email, setEmail] = useState({ value: '', error: '' })
  const [phone, setPhone] = useState({ value: '', error: '' })
  const [password, setPassword] = useState({ value: '', error: '' })
  const [loading, setLoading] = useState(false)
  const [mainProfil, setmainProfil] = useState("https://firebasestorage.googleapis.com/v0/b/database-projet-yo.appspot.com/o/profils%2Fe832a81a-398a-4382-97cd-32fee95ff09d.png?alt=media&token=a2a93f20-bb91-4c00-ac68-a8a82dba99b2")
  const [profilLoading, setProfilLoading] = useState(true)
  const [disabled, setDisabled] = useState(true)
  const [loadingStatus, setLoadingStatus] = useState(true)
  const [statusName, setStatusName] = useState('user-clock')
  const [load, setLoad]=useState(true)
  const [change, setChange] = useState(true);

  const checkStatus = () => {
    setLoadingStatus(true)
    selectDoc(db,'Promoteurs',IdPromoteur).then((doc)=>{
      setLoadingStatus(true)
      switch (doc.status) {
        case 'rejété':
          setStatusName('user-times')
          setLoadingStatus(false)
            Alert.alert('Information !!!',"Votre compte a été rejété pour : " + doc.motifReject , [
              {
                text: 'Ok'
              }
            ])
          break;
        case 'en attente de validation':
          setStatusName('user-clock')
          setLoadingStatus(false)
          Alert.alert('Information !!!',"Votre compte est encore en attente de validation n'hésiter pas a nous contacté au besoin " , [
            {
              text: 'Ok'
            }
          ])
        break
        case 'validé':
          setStatusName('user-check')
          setLoadingStatus(false)
            Alert.alert('Information !!!', "Votre compte a été validé vous pouvez dés a present publier des évènements",[
              {
                text: 'Compris',
              }
            ])
          break
        default:
          setStatusName('user-clock')
          setLoadingStatus(false)
          console.log('situation inattendu')
          break;
      }
    })
  }

  const navigateur = useNavigation()
  navigateur.setOptions({
    headerRight: () => (
      <View style={{flexDirection:'row'}}>
        {loadingStatus ?
        (
        <View style={{ height:30, marginTop: Platform.OS === 'android' ? 5 : 5, marginRight: Platform.OS === 'android' ? 5 : 5}}>
          <LoadingSize size={22} />
        </View>):
        <TouchableOpacity style={{ width:30, marginTop: Platform.OS === 'android' ? 5 : 5, marginRight: Platform.OS === 'android' ? 5 : 5}} onPress={()=>checkStatus()}>
          <Ionicons name={statusName} color={'#00A6DB'} style={{alignSelf: 'flex-end'}} size={22}  />
        </TouchableOpacity>
        }
        <TouchableOpacity style={{ width:30, marginTop: Platform.OS === 'android' ? 5 : 5, marginRight: Platform.OS === 'android' ? 15 : 5}} onPress={()=> 
          {
            Alert.alert("Vous allez sortir de l'application", "Voulez vous vraiment vous  déconnecter ?", [
              {
                text: 'Non',
                style: 'cancel',
              },
              { text: 'Oui', onPress: () => navigateur.reset({
                  index: 0,
                  routes: [{ name: 'StartScreen' }],
                })
            },
            ])
          }
          }>
            <Ionicons name={'door-open'} color={'#00A6DB'} style={{alignSelf: 'flex-end'}} size={22} />
          </TouchableOpacity>
      </View>
    ),
  })

  const handleUpdate =() => {
  const socialnameError = socialnameValidator(socialname.value)
  const nameError = nameValidator(name.value)
  const emailError = emailValidator(email.value)
  const passwordError = passwordValidator(password.value)
  const phoneError = phoneValidator(phone.value)
  if (emailError || passwordError || nameError || socialnameError || phoneError) {
    setName({ ...name, error: nameError })
    setEmail({ ...email, error: emailError })
    setPassword({ ...password, error: passwordError })
    setsocialname({ ...socialname, error: socialnameError })
    setPhone({...phone, error: phoneError})
    return
  }else{
    setLoad(!load)
    Alert.alert("Attention !!!", "Toutes les modifications apportées seront enregisté Voulez vous vraiment enregistré ces modifcations ?", [
      {
        text: 'Non',
        style: 'cancel',
      },
      { text: 'Oui', onPress: () => {
          updateDocument(db,'Promoteurs', IdPromoteur, {
            Date_Creation: new Date().toUTCString(),
            Email: email.value,
            Nom: name.value,
            Nom_Entreprise: socialname.value,
            Password: password.value,
            RCCM: RCCM.value,
            Numero: phone.value
        },"Les informations ont été mises à jour",)
        navigation.goBack()
        }
      },
    ])
  }}
  const handleDelete = () => {
    setLoad(!load)
    if(disabled){
      Alert.alert('Operation Impossible','vous ne pouvez pas supprimé ce compte car il a été validé')
    }else{
      Alert.alert("Attention !! ", "Vous tentez de supprimer votre compte Voulez vous vraiment éffectué cet action ?", [
        {
          text: 'Non',
          style: 'cancel',
        },
        { text: 'Oui', onPress: () => {
          Alert.alert("Cette action est irreversible","lorsque vous cliquerez sur 'OK' vous ne pourrez avoir acces a ce compte ", [
            {
              text: 'Annuler',
              style: 'cancel',
            },
            {
              text: 'Ok', onPress: () => {
                updateDocument(db,'Promoteurs', IdPromoteur, {
                  state: 'supprimé'
              },"Suppresion éffectué",)
              navigateur.reset({
                index: 0,
                routes: [{ name: 'StartScreen' }],
              })
              }
            }
          ])
          }
        },
      ])
    }
  }
    
  useEffect(()=> { 
    onSnapshot(doc(db,'Promoteurs',IdPromoteur), (document) => {
      console.log('something change succesfull')
      setProfilLoading(true)
      selectDoc(db,'Promoteurs',IdPromoteur).then(
          (result)=>{
              setLoadingStatus(true)
              switch (result.status) {
                case 'rejété':
                  setStatusName('user-times')
                  setLoadingStatus(false)
                  break;
                case 'en attente de validation':
                  setStatusName('user-clock')
                  setLoadingStatus(false)
                break
                case 'validé':
                    setStatusName('user-check')
                    setLoadingStatus(false)
                  break
                default:
                  setStatusName('user-clock')
                  setLoadingStatus(false)
                  console.log('situation inattendu')
                  break;
              }
              setsocialname({value: result.Nom_Entreprise, error:''})
              setName({value: result.Nom, error:''})
              setRCCM({value: result.RCCM, error:''})
              setEmail({value: result.Email, error:''})
              setPassword({value: result.Password, error:''})
              setPhone({value: result.Numero, error: ''})
              setLoading(true)
              setmainProfil(result.Profil)
              setProfilLoading(false)
              if(result.status == 'validé'){
                setDisabled(true)
                if(result.alertChange){
                  Alert.alert("Attention !!!","certaines informations ne peuvent etre modifiées et vous ne pouvez plus supprimé ce compte car il a été validé",[
                    {
                      text: 'ne plus afficher', onPress: ()=> { updateDocument(db,'Promoteurs', IdPromoteur, {alertChange: false,},'cette notification ne sera plus afficher')},
                      style: 'cancel'
                    },
                    {
                      text: 'ok',
                    }
                  ])
                }
              }else{
                setDisabled(false)
              }
          }
      ).catch((error)=>{console.log(error)})
    })
  },[])
    return(
        <SafeAreaView >
            <ScrollView style={styles.scrollView}>
            <View style={styles.container}
            contentContainerStyle={styles.scrollView}>
              {profilLoading ?
              (<View style={styles.profilLoading}>
                <Loading />
              </View>) :
                <Image
                style={styles.userImg}
                source={{uri: mainProfil}}
                />
              }
                <Ionicons name={'cogs'} color={'#00A6DB'} style={{alignSelf: 'center'}} size={30} />
                <Text style={styles.userName}>Géneral</Text>
                {loading ?
                (<View>
                <View style={styles.action}>
                  <FontAwesome name="user-o" color="#00A6DB" size={20} />
                  <TextInput
                      placeholder="Nom du promoteur"
                      placeholderTextColor="#666666"
                      autoCorrect={false}
                      value={name.value}
                      onChangeText={(text) => setName({ value: text, error: '' })}
                      style={styles.textInput}
                  />
                  </View>
                  <Separator />
                  <View style={styles.action}>
                  <FontAwesome name="hospital-o" color="#00A6DB" size={20} />
                  <TextInput
                      placeholder="Nom de l'entreprise"
                      placeholderTextColor="#666666"
                      editable={!disabled}
                      autoCorrect={false}
                      value={socialname.value}
                      onChangeText={(text) => setsocialname({ value: text, error: '' })}
                      style={styles.textInput}
                  />
                  </View>
                  <Separator />
                  <View style={styles.action}>
                  <FontAwesome name="cc" color="#00A6DB" size={20} />
                  <TextInput
                      placeholder="RCCM"
                      placeholderTextColor="#666666"
                      autoCorrect={false}
                      editable={!disabled}
                      value={RCCM.value}
                      onChangeText={(text) => setRCCM({ value: text, error: '' })}
                      style={styles.textInput}
                      autoCapitalize
                  />
                  </View>
                  <Separator />
                  <View style={styles.action}>
                  <FontAwesome name="low-vision" color="#00A6DB" size={20} />
                  <TextInput
                      placeholder="Mot de passe"
                      placeholderTextColor="#666666"
                      autoCorrect={false}
                      value={password.value}
                      onChangeText={(text) => setPassword({ value: text, error: '' })}
                      style={styles.textInput}
                      disable
                      secureTextEntry
                  />
                  </View>
                  <Separator />
                  <View style={styles.action}>
                  <FontAwesome name="at" color="#00A6DB" size={20} />
                  <TextInput
                      placeholder="email"
                      placeholderTextColor="#666666"
                      editable={!disabled}
                      autoCorrect={false}
                      value={email.value}
                      onChangeText={(text) => setEmail({ value: text, error: '' })}
                      style={styles.textInput}
                  />
                </View>
                <Separator />
                <View style={styles.action}>
                <FontAwesome name="phone" color="#00A6DB" size={20} />
                <TextInput
                    placeholder="Numéro de telephone"
                    placeholderTextColor="#666666"
                    editable={!disabled}
                    autoCorrect={false}
                    value={phone.value}
                    onChangeText={(text) => setPhone({value: text, error: ''})}
                    keyboardType={'numeric'}
                    style={styles.textInput}
                />
                </View>
                </View>):
                <Loading/>
                }
                <Separator />
                <Button
                    style={styles.button}
                    title="Mettre à jour"
                    onPress={()=> handleUpdate()}
                />
                <Separator />
                <TouchableOpacity style={[styles.buttonn2, {opacity: disabled ? 0.3 : 1}]} onPress={()=> handleDelete()}>
                  <Text style={styles.text}>Supprimer mon compte</Text>
                </TouchableOpacity>
            </View>
            </ScrollView>
        </SafeAreaView>
    )
}


const styles = StyleSheet.create({
  scrollView:{
    height: "100%",
  },
  userImg: {
    height: 80,
    width: 80,
    borderRadius: 75,
    alignSelf: 'center'
  },
    container: {
        flex: 1,
        // justifyContent: 'center',
        // alignItems: 'center',
        // backgroundColor: '#fff',
        padding: 20,
       
    },
    Text: {
        fontSize: 30,
        color: "#333333",
    },
    userName: {
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 10,
        marginBottom: 10,
        fontSize: 20,
    },
    icon: {
        height: 50,
        width: 30,
    },
    action: {
        flexDirection: 'row',
        marginTop: Platform.OS === 'ios' ? 10: 5,
        marginBottom: Platform.OS === 'ios' ? 10: 5,
        borderBottomWidth: 1,
        borderBottomColor: '#f2f2f2',
        paddingBottom: 5,
      },
      textInput: {
        flex: 1,
        marginTop: Platform.OS === 'ios' ? 0 : 0,
        paddingLeft: 10,
        color: '#333333',
      },
      separator: {
        marginBottom: Platform.OS === 'android'? 8:  8,
        borderBottomColor: '#737373',
        borderBottomWidth: StyleSheet.hairlineWidth,
      },
      button: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        paddingHorizontal: 32,
        borderRadius: 4,
        elevation: 3,
        backgroundColor: '#00A6DB',
    },
    buttonn2: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        paddingHorizontal: 32,
        borderRadius: 4,
        elevation: 3,
        backgroundColor: '#FF0000',
    },
    text: {
        fontSize: 16,
        lineHeight: 21,
        fontWeight: 'bold',
        letterSpacing: 0.25,
        color: 'white',
      },
      profilLoading: {
        height:80
      }
  })