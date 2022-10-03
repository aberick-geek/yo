import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native";
import { View, Text, StyleSheet, ImageBackground, TouchableOpacity,  Alert, TextInput, Pressable, Platform } from "react-native";
import Ionicons from 'react-native-vector-icons/FontAwesome5';
import React, {useEffect, useContext, useState, } from 'react';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import firestore from '@firebase/firestore';
import PhoneInput from "react-native-phone-number-input";
import storage from '@firebase/storage';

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
export default function OptionAccountCommercial() {
    
    const Separator = () => (
      <View style={styles.separator} />
      );
    
    const EditProfileScreen = () => {
  const IdCommercial = route.params.Id
  const [name, setName] = useState({ value: '', error: '' })
  const [email, setEmail] = useState({ value: '', error: '' })
  const [password, setPassword] = useState({ value: '', error: '' })
  const [loading, setLoading] = useState(false)

    const handleUpdate =() => {
    const nameError = nameValidator(name.value)
    const emailError = emailValidator(email.value)
    const passwordError = passwordValidator(password.value)
    if (emailError || passwordError || nameError || socialnameError) {
      setName({ ...name, error: nameError })
      setEmail({ ...email, error: emailError })
      setPassword({ ...password, error: passwordError })
      setsocialname({ ...socialname, error: socialnameError })
      console.log(error)
      return
    }else{
      updateDocId(db,'Commercial', IdCommercial, {
                Date_Creation: new Date().toUTCString(),
                Email: email.value,
                Nom: name.value,
                Password: password.value,
            },"Les informations ont été mises à jour",)
            navigation.goBack()
    }}
    return(
        <SafeAreaView >
            <ScrollView style={styles.scrollView}>
            
            <View style={styles.container}
            contentContainerStyle={styles.scrollView}>
                <Ionicons name={'cogs'} color={'#000000'} style={{alignSelf: 'center'}} size={30} />
                <Text style={styles.userName}>Géneral</Text>
               <View style={styles.action}>
                <FontAwesome name="user-o" color="#00A6DB" size={20} />
                <TextInput
                    placeholder="Nom du commercial"
                    placeholderTextColor="#666666"
                    autoCorrect={false}
                    value={name.value}
                    onChangeText={(text) => setName({ value: text, error: '' })}
                    style={styles.textInput}
                />
                </View>
                <Separator />
                <View style={styles.action}>
                <FontAwesome name="low-vision" color="#00A6DB" size={20} />
                <TextInput
                    placeholder="Mot de passe"
                    placeholderTextColor="#666666"
                    autoCorrect={false}
                    value={Password.value}
                      onChangeText={(text) => setPassword({ value: text, error: '' })}
                    style={styles.textInput}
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
                />
                <PhoneInput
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
                </View>
                <Separator />
                <Button
                    style={styles.button}
                    title="Mettre à jour"
                    onPress={handleUpdate}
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
}