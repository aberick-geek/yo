import React, { useState } from 'react'
import { View, StyleSheet, TouchableOpacity, Alert } from 'react-native'
import { Text } from 'react-native-paper'
import Background from '../components/Background'
import Logo from '../components/Logo'
import Header from '../components/Header'
import Button from '../components/Button'
import TextInput from '../components/TextInput'
import BackButton from '../components/BackButton'
import { theme } from '../core/theme'
import { emailValidator } from '../helpers/emailValidator'
import { passwordValidator } from '../helpers/passwordValidator'
import { nameValidator } from '../helpers/nameValidator'
import {auth} from '../config/firebase';;
import { collection, addDoc, query, where, getDocs } from "firebase/firestore"; 
import { db } from '../config/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
import { phoneValidator } from '../helpers/phoneValidator'

export default function RegisterScreen({ navigation }) {
  const [name, setName] = useState({ value: '', error: '' })
  const [email, setEmail] = useState({ value: '', error: '' })
  const [password, setPassword] = useState({ value: '', error: '' })
  const [phone, setPhone] = useState({ value: '', error: '' })

  const handleSignUp =async () => {
    const date = new Date()
    //const socialnameError = socialnameValidator(socialname.value)
    const nameError = nameValidator(name.value)
    const emailError = emailValidator(email.value)
    const passwordError = passwordValidator(password.value)
    const phoneError = phoneValidator(phone.value)
    //const RCCMError = socialnameValidator(RCCM.value)
    if (emailError || passwordError || nameError || phoneError) {
      setName({ ...name, error: nameError })
      setEmail({ ...email, error: emailError })
      setPassword({ ...password, error: passwordError })
      setPhone({...phone, error: phoneError})
      //setsocialname({ ...socialname, error: socialnameError })
      //setRCCM({ ...RCCM, error: RCCMError })
      return
    }
    const q = query(collection(db, "Commercial"), where("Email", "==", email.value));
    const querySnapshot = await getDocs(q);
    if(querySnapshot.size === 0 ) {
      auth
      createUserWithEmailAndPassword(auth, email.value, password.value)
        .finally(async userCredentials => {
          const IdCommercial = await addDoc(collection(db, "Commercial"), {
            Date_Creation: date.toUTCString(),
            Email:email?.value,
            Nom:name?.value,
            //Nom_Entreprise:socialname?.value,
            Password:password?.value,
            Numero: phone?.value,
            //RCCM:RCCM?.value,
          }).then((doc)=>{
            Alert.alert(" Votre compte a bien été enregistré "," vous pouvez dès a present joindre des évènements ")
            navigation.reset({
              index: 0,
              routes: [{ name: 'DashboardCommercial', params: {id: doc.id} }],
            })
            return doc
          })
        })
    }else if(querySnapshot.size === 1){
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
              routes: [{ name: 'LoginScreenCommercial' }],
            }) },
          ])
        }else if(doc.data().state == 'supprimé'){
          Alert.alert("Attention !!!","ce compte a été supprimé aucun acces n'est autorisé")
        }
      })
    }else
    {
      Alert.alert("Attention !!!","cette adresse mail est suspect veuillez utilisé un autre pour pouvoir poursuivre l'inscription")
    }
    // const date = new Date()
    // // const socialnameError = socialnameValidator(socialname.value)
    // const nameError = nameValidator(name.value)
    // const emailError = emailValidator(email.value)
    // const passwordError = passwordValidator(password.value)
    // // const RCCMError = socialnameValidator(RCCM.value)
    // if (emailError || passwordError) {
    //   setName({ ...name, error: nameError })
    //   setEmail({ ...email, error: emailError })
    //   setPassword({ ...password, error: passwordError })
    //   // setsocialname({ ...socialname, error: socialnameError })
    //   // setRCCM({ ...RCCM, error: RCCMError })
    //   return
    // }
    // addDoc(collection(db, "Commercial"), {
    //   Date_Creation: date,
    //   Email:email?.value,
    //   ID:"",
    //   Nom:name?.value,
    //   // Nom_Entreprise:socialname?.value,
    //   Password:password?.value,
    //   // RCCM:RCCM?.value,
    // })
    // auth
    //   createUserWithEmailAndPassword(auth, email.value, password.value)
    //     .then(userCredentials => {
    //       const user = userCredentials.user;
    //       console.log(user.email);
    //       console.log(userCredentials)
    //       navigation.reset({
    //       index: 0,
    //       routes: [{ name: 'DashboardCommercial' }],
    //       })
    //     })
    //     // .catch(error => alert(error.message));
    //     .catch(error => {
    //       if (error.code === 'auth/email-already-in-use') {
    //         console.log('');
    //         Alert.alert("Cet utilisateur existe déja !", "Voulez vous vous connecter ?", [
    //         {
    //           text: 'Non',
    //           onPress: () => console.log('Non Pressed'),
    //           style: 'cancel',
    //         },
    //         { text: 'Oui', onPress: () => navigation.reset({
    //           index: 0,
    //           routes: [{ name: 'LoginScreen' }],
    //         }) },
    //       ]);}
      
    //       if (error.code === '') {
    //         console.log('');
    //         Alert.alert("Mot de passe incorrect", "Veillez réssayer", [
    //           {
    //             text: 'Annuler',
    //             onPress: () => console.log('Cancel Pressed'),
    //             style: 'cancel',
    //           },
    //           { text: 'OK', onPress: () => console.log('OK Pressed') },
    //         ]);
    //       }
    //       if (error.code === '') {
    //         console.log('');
    //         Alert.alert("Utilisateur introuvable", "Veillez vérifier vos informations", [
    //           {
    //             text: 'Annuler',
    //             onPress: () => console.log('Cancel Pressed'),
    //             style: 'cancel',
    //           },
    //           { text: 'OK', onPress: () => console.log('OK Pressed') },
    //         ]);
    //       }
      
    //       console.error(error);
    //     });
    }

  return (
    <Background>
      <BackButton goBack={navigation.goBack} />
      <Logo />
      <Header>Créer un compte</Header>
      <TextInput
        label="Nom"
        returnKeyType="next"
        value={name.value}
        onChangeText={(text) => setName({ value: text, error: '' })}
        error={!!name.error}
        errorText={name.error}
      />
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
        label="Numéro de telephone"
        value={phone.value}
        onChangeText={(text) => setPhone({value: text, error: ''})}
        keyboardType={'numeric'}
        error={!!phone.error}
        errorText={phone.error}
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
        <Text>Vous avez déja un compte ? </Text>
        <TouchableOpacity onPress={() => navigation.replace('LoginScreencommercial')}>
          <Text style={styles.link}> Connexion</Text>
        </TouchableOpacity>
      </View>
    </Background>
  )
}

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
