import React, { useState } from 'react'
import { View, StyleSheet, TouchableOpacity, Alert, Platform, ScrollView } from 'react-native'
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
import { phoneValidator } from '../helpers/phoneValidator'

export default function RegisterScreen({ navigation }) {
  const [socialname, setsocialname] = useState({ value: '', error: '' })
  const [RCCM, setRCCM] = useState({ value: '', error:''})
  const [name, setName] = useState({ value: '', error: '' })
  const [email, setEmail] = useState({ value: '', error: '' })
  const [password, setPassword] = useState({ value: '', error: '' })
  const [phone, setPhone] = useState({ value: '', error: '' })

  const handleSignUp = async () => {
    const date = new Date()
    const socialnameError = socialnameValidator(socialname.value)
    const nameError = nameValidator(name.value)
    const emailError = emailValidator(email.value)
    const passwordError = passwordValidator(password.value)
    const RCCMError = socialnameValidator(RCCM.value)
    const phoneError = phoneValidator(phone.value)
    if (emailError || passwordError || RCCMError || nameError || phoneError) {
      setName({ ...name, error: nameError })
      setEmail({ ...email, error: emailError })
      setPassword({ ...password, error: passwordError })
      setsocialname({ ...socialname, error: socialnameError })
      setRCCM({ ...RCCM, error: RCCMError })
      setPhone({...phone, error: phoneError})
      return
    }
    const q = query(collection(db, "Promoteurs"), where("Email", "==", email.value));
    const querySnapshot = await getDocs(q);
    if(querySnapshot.size === 0 ) {
      console.log('size')
      auth
      createUserWithEmailAndPassword(auth, email.value, password.value)
        .finally(async userCredentials => {
          const IdPromoteur = await addDoc(collection(db, "Promoteurs"), {
            Date_Creation: date.toUTCString(),
            Email:email?.value,
            Nom:name?.value,
            Nom_Entreprise:socialname?.value,
            Password:password?.value,
            RCCM:RCCM?.value,
            Numero: phone?.value,
            status: "en attente de validation",
            state: 'actif',
            alertChange: true,
            alertStatus: true,
            Profil: 'https://firebasestorage.googleapis.com/v0/b/database-projet-yo.appspot.com/o/profils%2Fe832a81a-398a-4382-97cd-32fee95ff09d.png?alt=media&token=a2a93f20-bb91-4c00-ac68-a8a82dba99b2'
          }).then((doc)=>{
            Alert.alert(" Votre compte a bien été enregistré ","vous serrez en mesure de publier des évènements lorsque votre de compte serra validé. vous allez etre notifier par mail pour tous changement qui surviendra")
            navigation.reset({
              index: 0,
              routes: [{ name: 'Dashboard', params: {id: doc.id} }],
            })
            return doc
          }).catch((error) => Alert.alert('Erreur',error))
        })
    }else if(querySnapshot.size == 1)
    {
      querySnapshot.forEach((doc)=>{
        if(doc.data().state == 'actif'){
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
        }else if(doc.data().state == 'supprimé'){
          Alert.alert("Attention !!!","ce compte a été supprimé aucun acces n'est autorisé")
        }
      })
    }
    else {
      Alert.alert("Attention !!!","cette adresse mail est suspect veuillez utilisé un autre pour pouvoir poursuivre l'inscription")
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
        label="Numéro de telephone"
        value={phone.value}
        onChangeText={(text) => setPhone({value: text, error: ''})}
        keyboardType={'numeric'}
        error={!!phone.error}
        errorText={phone.error}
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
      style={{ marginTop: Platform.OS === 'ios' ? 24 : 10}}
      >
      INSCRIPTION
      </Button> 
        <View style={styles.row}>
          <Text>Vous avez déjà un compte ?</Text>
        <TouchableOpacity onPress={() => navigation.replace('LoginScreen')}>
          <Text style={styles.link}> Connexion</Text>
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
  
