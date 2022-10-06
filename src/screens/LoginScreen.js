import React, { useState } from 'react'
import { TouchableOpacity, StyleSheet, View, Alert} from 'react-native'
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
import {auth} from '../config/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
import {collection, query, where, getDocs} from 'firebase/firestore'
import { db } from '../config/firebase'

export default function LoginScreen({ navigation }) {
  const [email, setemail] = useState({ value: '', error: '' })
  const [password, setPassword] = useState({ value: '', error: '' })

  const handleSignIn = async () => {
    const emailError = emailValidator(email.value)
    const passwordError = passwordValidator(password.value)
    if (emailError || passwordError) {
      setemail({ ...email, error: emailError })
      setPassword({ ...password, error: passwordError })
      return
    }
    const q = query(collection(db, "Promoteurs"), where("Email", "==", email.value));
    const querySnapshot = await getDocs(q);
    if(querySnapshot.size === 0 ) {
      Alert.alert("Vous n'avez pas de compte promoteur", "vous avez la possibilité de vous inscrire", [
        { text: "s'inscrire", onPress: () => navigation.replace('RegisterScreen') },
        { text: "Ok", onPress: () => console.log('Ok pressed') },
      ]);
    }else if(querySnapshot.size === 1)
    {
      querySnapshot.forEach((doc)=>{
        if(doc.data().state === 'actif'){
          const responce = querySnapshot.docs.filter((docs)=> docs.data().Password == password.value)
          if(!!responce[0]){
          auth
            signInWithEmailAndPassword(auth, email.value, password.value)
            .then(async userCredentials => {
              navigation.reset({
                index: 0,
                routes: [{ name: 'Dashboard', params: {id: responce[0].id} }],
              })
            })
            .catch(error => {
              // console.log(error)
              if (error.code === 'auth/wrong-password') {
                console.log('votre mot de passe est incorrect');
                Alert.alert("Mot de passe incorrect", "Veillez réessayer", [
                  {
                    text: 'Annuler',
                    onPress: () => console.log('Cancel Pressed'),
                    style: 'cancel',
                  },
                  { text: 'OK', onPress: () => console.log('OK Pressed') },
                ]);
              }
              if (error.code === 'auth/too-many-requests') {
                console.log('');
                Alert.alert("Trop de tentative", "Votre compte a été temporairement bloqué", [
                  {
                    text: 'Annuler',
                    onPress: () => console.log('Cancel Pressed'),
                    style: 'cancel',
                  },
                  { text: 'OK', onPress: () => console.log('OK Pressed') },
                ]);
              }
              if (error.code === 'auth/user-not-found') {
                console.log('');
                Alert.alert("Utilisateur introuvable", "Veillez vérifier vos informations", [
                  {
                    text: 'Annuler',
                    onPress: () => console.log('Cancel Pressed'),
                    style: 'cancel',
                  },
                  { text: 'OK', onPress: () => console.log('OK Pressed') },
                ]);
              }
    
              console.error(error);
            });
          }
          else{
            Alert.alert("Mot de passe incorrect", "Veillez réessayer", [
              { text: 'Réesayer', onPress: () => console.log('retry') },
            ]);
          }
        }
        else if (doc.data().state === 'supprimé') {
          Alert.alert("ce compte a été supprimé aucun acces n'est autorisé")
        }
      })
    }else{
      Alert.alert("cette adresse mail est signalé comme suspect veuillez vous inscrire avec une adresse mail autre")
    }
    
  }
 
  return (
    <Background>
      <View style={styles.ScrollView}>
        <BackButton goBack={navigation.goBack} />
        <Logo />
        <Header>Compte promoteur</Header>
        <TextInput
          label="email"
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
          // returnKeyType="done"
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
          <TouchableOpacity onPress={() => navigation.replace('RegisterScreen')}>
            <Text style={styles.link}> Inscription</Text>
          </TouchableOpacity>
        </View>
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
  ScrollView: {
    height: '100%',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center'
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
