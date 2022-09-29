import React, { useState } from 'react'
import { View, StyleSheet, TouchableOpacity, Alert } from 'react-native'
import { Text } from 'react-native-paper'
import Background from '../components/Background'
import Header from '../components/Header'
import Button from '../components/Button'
import TextInput from '../components/TextInput'
import BackButton from '../components/BackButton'
import { theme } from '../core/theme'
import { emailValidator } from '../helpers/emailValidator'
import { passwordValidator } from '../helpers/passwordValidator'
import { nameValidator } from '../helpers/nameValidator'
import { socialnameValidator } from '../helpers/socialnameValidator'
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
import {auth} from '../config/firebase';
import { collection, addDoc, getDocs, getDoc, where, query } from "firebase/firestore"; 
import { db } from '../config/firebase';

export default function RegisterScreen({ navigation }) {
  const [socialname, setsocialname] = useState({ value: '', error: '' })
  const [RCCM, setRCCM] = useState({ value: '', error:''})
  const [name, setName] = useState({ value: '', error: '' })
  const [email, setEmail] = useState({ value: '', error: '' })
  const [password, setPassword] = useState({ value: '', error: '' })

  const handleSignUp = async () => {
    const date = new Date()
    const socialnameError = socialnameValidator(socialname.value)
    const nameError = nameValidator(name.value)
    const emailError = emailValidator(email.value)
    const passwordError = passwordValidator(password.value)
    const RCCMError = socialnameValidator(RCCM.value)
    if (emailError || passwordError) {
      setName({ ...name, error: nameError })
      setEmail({ ...email, error: emailError })
      setPassword({ ...password, error: passwordError })
      setsocialname({ ...socialname, error: socialnameError })
      setRCCM({ ...RCCM, error: RCCMError })
      return
    }
    const q = query(collection(db, "Promoteurs"), where("Email", "==", email.value), where("Password", "==", password.value));
    const querySnapshot = await getDocs(q);
    if(querySnapshot.size === 0 ) {
      console.log('size')
      auth
      createUserWithEmailAndPassword(auth, email.value, password.value)
        .then(async userCredentials => {
          const IdPromoteur = await addDoc(collection(db, "Promoteurs"), {
            Date_Creation: date,
            Email:email?.value,
            Nom:name?.value,
            Nom_Entreprise:socialname?.value,
            Password:password?.value,
            RCCM:RCCM?.value,
          }).then(console.log('vous etes connecté'))
          navigation.reset({
            index: 0,
            routes: [{ name: 'Dashboard', params: {id: IdPromoteur.id} }],
          })
        })
        .catch(async error => {
          const IdPromoteur = await addDoc(collection(db, "Promoteurs"), {
            Date_Creation: date,
            Email:email?.value,
            Nom:name?.value,
            Nom_Entreprise:socialname?.value,
            Password:password?.value,
            RCCM:RCCM?.value,
          }).then(console.log('vous etes connecté'))
          navigation.reset({
            index: 0,
            routes: [{ name: 'Dashboard', params: {id: IdPromoteur.id} }],
          })
        }
        );
    }else{
      console.log('salut')
      Alert.alert("Cet utilisateur existe déja !", "Voulez vous vous connecter ?", [
        {
          text: 'Non',
          onPress: () => console.log('Non Pressed'),
          style: 'cancel',
        },
        { text: 'Oui', onPress: () => navigation.reset({
          index: 0,
          routes: [{ name: 'LoginScreen' }],
        }) },
      ])
    }
  }
 
  return (
    <Background>
      <BackButton goBack={navigation.goBack}/>
      <Header>Créer un compte promoteur</Header>
      <TextInput
      label="Email"
      returnKeyType="next"
      value={email.value}
      onChangeText={(text) => setEmail({ value: text, error: '' })}
      error={!!email.error}
      errorText={email.error}
      autoCapitalize="none"
      autoCompleteType="email"
      textContentType="emailAddress"
      keyboardType="email-address"
    />
    <TextInput
        label="Nom du promoteur"
        returnKeyType="next"
        value={name.value}
        onChangeText={(text) => setName({ value: text, error: '' })}
        error={!!name.error}
        errorText={name.error}
        inlineImageLeft='user'

      />
    <TextInput
        label="Nom de l'entreprise"
        returnKeyType="next"
        value={socialname.value}
        onChangeText={(text) => setsocialname({ value: text, error: '' })}
        error={!!socialname.error}
        errorText={socialname.error}
      />
      <TextInput

        label="RCCM"
        returnKeyType="next"
        value={RCCM.value}
        onChangeText={(text) => setRCCM({ value: text, error: '' })}
        error={!!RCCM.error}
        errorText={RCCM.error}
        textAlign={"center"}
        autoCapitalize="characters"
      />
    <TextInput
      label="Mot de passe"
      returnKeyType="done"
      value={password.value}
      onChangeText={(text) => setPassword({ value: text, error: '' })}
      error={!!password.error}
      errorText={password.error}
      secureTextEntry
    />
      <Button
      mode="contained"
      onPress={handleSignUp}
      style={{ marginTop: 24 }}
      >
    INSCRIPTION
    </Button>
         
        <View style={styles.row}>
          <Text>Vous avez déjà un compte ?</Text>
        <TouchableOpacity onPress={() => navigation.replace('LoginScreen')}>
          <Text style={styles.link}>Connexion</Text>
        </TouchableOpacity>
        </View>
    </Background>
  )}

  const styles = StyleSheet.create({
    row: {
      flexDirection: 'row',
      marginTop: 4,
    },
    link: {
      fontWeight: 'bold',
      color: theme.colors.primary,
    },
  })
  
