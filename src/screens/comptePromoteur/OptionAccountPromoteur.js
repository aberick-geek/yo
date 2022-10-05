import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native";
import { Image, View, Text, StyleSheet, ImageBackground, TouchableOpacity,  Alert, TextInput, Pressable, Platform } from "react-native";
import Ionicons from 'react-native-vector-icons/FontAwesome5';
import React, {useEffect, useContext, useState, } from 'react';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import firestore from '@firebase/firestore';
import { insertSubDoc, selectDoc, updateSubDoc , updateDocId, updateDocument} from '../../helpers/request';
import { emailValidator } from '../../helpers/emailValidator'
import { passwordValidator } from '../../helpers/passwordValidator'
import { nameValidator } from '../../helpers/nameValidator'
import { socialnameValidator } from '../../helpers/socialnameValidator'
import { phoneValidator } from '../../helpers/phoneValidator'
import { useNavigation } from '@react-navigation/native'
import { db } from '../../config/firebase'
import Loading from "../../components/loading";
import storage from '@firebase/storage';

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
      <Pressable style={styles.buttonn2} onPress={onPress}>
        <Text style={styles.text}>{title}</Text>
      </Pressable>
    );
  }
//   const handleDelete =() => {
//     auth
//        signInWithEmailAndPassword(auth, email.value, password.value)
//       .then(userCredentials => {
// 	firebase.database().ref('/users').child(user.uid).remove();
//         return user.delete();
//    });
// }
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

  const navigateur = useNavigation()
  navigateur.setOptions({
    headerRight: () => (
      <View> 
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
            <Ionicons name={'sign-out-alt'} color={'#00A6DB'} style={{alignSelf: 'flex-end'}} size={22} />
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
    Alert.alert("Toutes les modifications apportées seront enregisté", "Voulez vous vraiment enregistré ces modifcations ?", [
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
  // const handleUpdate = async(IdPromoteur) => {
  //   firestore()
  //   .collection('Promoteurs')
  //   .doc("IdPromoteur")
  //   .update({
  //     Date_Creation: new Date().toUTCString(),
  //     Email: email.value,
  //     Nom: name.value,
  //     Nom_Entreprise: socialname.value,
  //     Password: password.value,
  //     RCCM: RCCM.value,
  //   })
  //   .then(() => {
  //     console.log('User Updated!');
  //     Alert.alert(
  //       'Profile Updated!',
  //       'Your profile has been updated successfully.'
  //     );
  //   }).catch((error)=>{console.log(error)})
  // }
    
  useEffect(()=> { 
    setProfilLoading(true)
    selectDoc(db,'Promoteurs',IdPromoteur).then(
        (result)=>{
            setsocialname({value: result.Nom_Entreprise, error:''})
            setName({value: result.Nom, error:''})
            setRCCM({value: result.RCCM, error:''})
            setEmail({value: result.Email, error:''})
            setPassword({value: result.Password, error:''})
            setPhone({value: result.Numero, error: ''})
            setLoading(true)
            setmainProfil(result.Profil)
            setProfilLoading(false)
            return result
        }
    ).catch((error)=>{console.log(error)})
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
                    onPress={()=>handleUpdate()}
                />
                <Separator />
                <Buttonn2
                    style={styles.buttonn2}
                    title="Supprimer mon compte"
                    // onPress={handleDelete}
                />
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