import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native";
import { Image, View, Text, StyleSheet, ImageBackground, TouchableOpacity,  Alert, TextInput, Pressable, Platform } from "react-native";
import Ionicons from 'react-native-vector-icons/FontAwesome5';
import React, {useEffect, useContext, useState, } from 'react';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import firestore from '@firebase/firestore';
import { insertSubDoc, selectDoc, updateSubDoc , updateDocId} from '../../helpers/request';
import { emailValidator } from '../../helpers/emailValidator'
import { passwordValidator } from '../../helpers/passwordValidator'
import { nameValidator } from '../../helpers/nameValidator'
import { socialnameValidator } from '../../helpers/socialnameValidator'
import PhoneInput from "react-native-phone-number-input";
import { db } from '../../config/firebase'
import Loading from "../../components/loading";
import storage from '@firebase/storage';

  const Separator = () => (
  <View style={styles.separator} />
  );

  export  function Button(props) {
    const { onPress, title = 'Save' } = props;
    return (
      <Pressable style={styles.button} onPress={onPress}>
        <Text style={styles.text}>{title}</Text>
      </Pressable>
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
  const EditProfileScreen = () => {
    // const {user, logout} = useContext(AuthContext);
    const [image, setImage] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [transferred, setTransferred] = useState(0);
    const [userData, setUserData] = useState(null);
  
    const getUser = async() => {
      const currentUser = await firestore()
      .collection('users')
      .doc(user.uid)
      .get()
      .then((documentSnapshot) => {
        if( documentSnapshot.exists ) {
          console.log('User Data', documentSnapshot.data());
          setUserData(documentSnapshot.data());
        }
      })
    }}
  const handleUpdate = async() => {
    firestore()
    .collection('users')
    .doc(user.uid)
    .update({
      fname: userData.fname,
      lname: userData.lname,
      about: userData.about,
      phone: userData.phone,
      country: userData.country,
      city: userData.city,
      userImg: imgUrl,
    })
    .then(() => {
      console.log('User Updated!');
      Alert.alert(
        'Profile Updated!',
        'Your profile has been updated successfully.'
      );
    })
  }

  const handleDelete =() => {
    auth
       signInWithEmailAndPassword(auth, email.value, password.value)
      .then(userCredentials => {
	firebase.database().ref('/users').child(user.uid).remove();
        return user.delete();
   });
}
export default function OptionAccountPromoteur({route}) {
  useEffect(()=>{
    console.log(route.params.Id)
  },[])
    return(
        <SafeAreaView >
            <ScrollView style={styles.scrollView}>
            <View style={styles.container}
            contentContainerStyle={styles.scrollView}>
              <Image
                style={styles.userImg}
                source={require('../../assets/user.jpg')}
              />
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
                      editable="false"
                      maxLength="30"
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
                {/* <TextInput
                    placeholder="Numéro de telephone"
                    placeholderTextColor="#666666"
                    autoCorrect={false}
                    // value={userData ? userData.fname : ''}
                    // onChangeText={(txt) => setUserData({...userData, fname: txt})}
                    style={styles.textInput}
                /> */}
                </View>
                {/* <PhoneInput
                    // ref={phoneInput}
                    // defaultValue={value}
                    defaultCode="DM"
                    layout="first"
                    onChangeText={(text) => {
                      setValue(text);
                    }}
                    onChangeFormattedText={(text) => {
                      setFormattedValue(text);
                    }}
                    withDarkTheme
                    withShadow
                    autoFocus
                /> */}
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
        marginTop: 10,
        marginBottom: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#f2f2f2',
        paddingBottom: 5,
      },
      textInput: {
        flex: 1,
        marginTop: Platform.OS === 'ios' ? 0 : -12,
        paddingLeft: 10,
        color: '#333333',
      },
      separator: {
        marginVertical: 8,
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
  })