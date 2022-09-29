import React, { useState } from 'react'
import { TouchableOpacity, StyleSheet, View, Alert } from 'react-native'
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
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
import {auth} from '../config/firebase';;
import { collection, addDoc,query ,getDocs, where } from "firebase/firestore"; 
import { db } from '../config/firebase';

export default function LoginScreencommercial({ navigation }) {
  const [email, setemail] = useState({ value: '', error: '' })
  const [password, setPassword] = useState({ value: '', error: '' })

  const handleSignIn =async () => {

    const emailError = emailValidator(email.value)
    const passwordError = passwordValidator(password.value)
    if (emailError || passwordError) {
      setemail({ ...email, error: emailError })
      setPassword({ ...password, error: passwordError })
      return
    }
    const q = query(collection(db, "Commercial"), where("Email", "==", email.value));
    const querySnapshot = await getDocs(q);
    if(querySnapshot.size === 0 ) {
      Alert.alert("Vous n'avez pas de compte commercial", "vous avez la possibilité de vous inscrire", [
        { text: "s'inscrire", onPress: () => navigation.replace('RegisterScreenCommercial') },
        { text: "Ok", onPress: () => console.log('Ok pressed') },
      ]);
    }else{
      const responce = querySnapshot.docs.filter((i)=> {
        if(i.data().Password === password.value) 
          {
            console.log('ici')
            return i
          }
          else
          {
            return null
          }
      })
      if(!!responce[0]){
  auth
    signInWithEmailAndPassword(auth, email.value, password.value)
      .finally(async () => {
        navigation.reset({
          index: 0,
          routes: [{ name: 'DashboardCommercial', params: {id: responce[0].id} }],
        })
      })
      }
      else{
        Alert.alert("Mot de passe incorrect", "Veillez réessayer", [
          { text: 'Réesayer', onPress: () => console.log('retry') },
        ]);
      }
    }
    
  
    // const emailError = emailValidator(email.value)
    // const passwordError = passwordValidator(password.value)
    // if (emailError || passwordError) {
    //   setemail({ ...email, error: emailError })
    //   setPassword({ ...password, error: passwordError })
    //   return
    // }
    // auth
    //    signInWithEmailAndPassword(auth, email.value, password.value)
    //   .then(userCredentials => {
    //     const user = userCredentials.user;
    //     console.log(user.email);
    //     navigation.reset({
    //       index: 0,
    //       routes: [{ name: 'DashboardCommercial' }],
    //       })
    //   })
    //   .catch(error => {
    //     // console.log(error)
    //     if (error.code === 'auth/wrong-password') {
    //       console.log('');
    //       Alert.alert("Mot de passe incorrect", "Veillez réessayer", [
    //         {
    //           text: 'Annuler',
    //           onPress: () => console.log('Cancel Pressed'),
    //           style: 'cancel',
    //         },
    //         { text: 'OK', onPress: () => console.log('OK Pressed') },
    //       ]);
    //     }
    //     if (error.code === 'auth/too-many-requests') {
    //       console.log('');
    //       Alert.alert("Trop de tentative", "Votre compte a été temporairement bloqué", [
    //         {
    //           text: 'Annuler',
    //           onPress: () => console.log('Cancel Pressed'),
    //           style: 'cancel',
    //         },
    //         { text: 'OK', onPress: () => console.log('OK Pressed') },
    //       ]);
    //     }
    //     if (error.code === 'auth/user-not-found') {
    //       console.log('');
    //       Alert.alert("Utilisateur introuvable", "Veillez vérifier vos informations", [
    //         {
    //           text: 'Annuler',
    //           onPress: () => console.log('Cancel Pressed'),
    //           style: 'cancel',
    //         },
    //         { text: 'OK', onPress: () => console.log('OK Pressed') },
    //       ]);
    //     }
    
    //     console.error(error);
    //   });
  }

  return (
    <Background>
      <BackButton goBack={navigation.goBack} />
      <Logo />
      <Header>Compte commercial</Header>
      <TextInput
        label="Email"
        returnKeyType="next"
        value={email.value}
        onChangeText={(text) => setemail({ value: text, error: '' })}
        error={!!email.error}
        errorText={email.error}
        autoCapitalize="none"
        autoCompleteType="email"
        textContentType="emailAddress"
        keyboardType="email-address"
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
      <View style={styles.forgotPassword}>
        <TouchableOpacity
          onPress={() => navigation.navigate('ResetPasswordScreen')}
        >
          <Text style={styles.forgot}>Mot de passe oublié ?</Text>
        </TouchableOpacity>
      </View>
      <Button mode="contained" onPress={handleSignIn}>
        Connexion
      </Button>
      <View style={styles.row}>
        <Text>Vous n'avez pas encore de compte ?</Text>
        <TouchableOpacity onPress={() => navigation.replace('RegisterScreencommercial')}>
          <Text style={styles.link}>Inscription</Text>
        </TouchableOpacity>
      </View>
    </Background>
  )
}

const styles = StyleSheet.create({
  forgotPassword: {
    width: '100%',
    alignItems: 'flex-end',
    marginBottom: 24,
  },
  row: {
    flexDirection: 'row',
    marginTop: 4,
  },
  forgot: {
    fontSize: 13,
    color: theme.colors.secondary,
  },
  link: {
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
})
