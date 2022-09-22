import React, { useState } from 'react'
import { View, StyleSheet, AlertIOS, TouchableOpacity } from 'react-native'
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
import { repeatpasswordValidator } from '../helpers/repeatpasswordValidator'
import { nameValidator } from '../helpers/nameValidator'
import { socialnameValidator } from '../helpers/socialnameValidator'
import { ScrollView } from 'react-native-gesture-handler'
import { useRef } from 'react'
import { addItem } from '../services/ItemService'; 
import { getFirestore } from 'firebase/firestore'
import { collection, addDoc } from "firebase/firestore"; 
import { db } from '../config/firebase';
import { getAuth } from 'firebase/auth';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
import { Form, FormItem } from 'react-native-form-component';
import {auth} from '../config/firebase';;

export default function RegisterScreen({ navigation }) {
  async function create (){
    try {
      await addDoc(collection(db, "Promoteurs"), {
        Date_Creation: "",
        Email:email?.value,
        ID:"",
        Nom:name?.value,
        Nom_Entreprise:socialname?.value,
        Password:password?.value,
        RCCM:RCCM?.value,
      })

      console.log("data submitted");
    } catch(error) {
      console.log(error);
    }
  }
  

  const register = async () => {
    try {
    const user = await createUserWithEmailAndPassword( auth, email, password);

    console.log(user);
    }
    catch (error) {
    console.log(error.message);
    }
  };
  
  const [name, setName] = useState({ value: '', error: '' })
  const [email, setEmail] = useState({ value: '', error: '' })
  const [password, setPassword] = useState({ value: '', error: '' })
  const [repeatpassword, setrepeatPassword] = useState({ value: '', error: '' })
  const [socialname, setsocialname] = useState({ value: '', error:''})
  const [RCCM, setRCCM] = useState({ value: '', error:''})

  const onSignUpPressed = () => {
  const nameError = nameValidator(name.value)
  const emailError = emailValidator(email.value)
  const passwordError = passwordValidator(password.value)
  const repeatpasswordError = repeatpasswordValidator(repeatpassword.value)
  const socialnameError = socialnameValidator(socialname.value)
  const RCCMError = socialnameValidator(RCCM.value)
  if (emailError || passwordError || nameError || socialnameError) {
    setName({ ...name, error: nameError })
    setEmail({ ...email, error: emailError })
    setPassword({ ...password, error: passwordError })
    setsocialname({ ...socialname, error: socialnameError })
    setRCCM({ ...RCCM, error: RCCMError })
    setrepeatPassword({ ...repeatpassword, error: repeatpasswordError })
    return
  }
  navigation.reset({
    index: 0,
    routes: [{ name: 'Dashboard' }],
  })
}
  return (
    <Background>
      <BackButton goBack={navigation.goBack}/>
      <Header>Créer un compte promoteur</Header>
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
          label="Mot de passe"
          returnKeyType="done"
          value={password.value}
          onChangeText={(text) => setPassword({ value: text, error: '' })}
          error={!!password.error}
          errorText={password.error}
          secureTextEntry
        />
        {/* <TextInput
          label="Confirmer le mot de passe"
          returnKeyType="done"
          value={repeatpassword.value}
          onChangeText={(text) => setrepeatPassword({ value: text, error: '' })}
          error={!!repeatpassword.error}
          errorText={repeatpassword.error}
          secureTextEntry
        /> */}
        <Button
          mode="contained"
          onClick={register}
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
