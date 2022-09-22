import React, { useState } from 'react'
import { TouchableOpacity, StyleSheet, View } from 'react-native'
import { Text } from 'react-native-paper'
import Background from '../components/Background'
import Logo from '../components/Logo'
import Header from '../components/Header'
import Button from '../components/Button'
import TextInput from '../components/TextInput'
import BackButton from '../components/BackButton'
import { theme } from '../core/theme'
import { socialnameValidator } from '../helpers/socialnameValidator'
import { passwordValidator } from '../helpers/passwordValidator'
import { doc, setDoc } from "firebase/firestore"; 
import { db } from '../config/firebase'

export default function LoginScreen({ navigation }) {
  const [Socialname, setSocialname] = useState({ value: '', error: '' })
  const [password, setPassword] = useState({ value: '', error: '' })

  const onLoginPressed = () => {
    const SocialnameError = socialnameValidator(Socialname.value)
    const passwordError = passwordValidator(password.value)

    if (SocialnameError || passwordError) {
      setSocialname({ ...Socialname, error: SocialnameError })
      setPassword({ ...password, error: passwordError })
      return
    }
    navigation.reset({
      index: 0,
      routes: [{ name: 'Dashboard' }],
    })
  }

  return (
    <Background>
      <View style={styles.ScrollView}>
        <BackButton goBack={navigation.goBack} />
        <Logo />
        <Header>Compte promoteur</Header>
        <TextInput
          label="Nom de l'entreprise"
          returnKeyType="next"
          value={Socialname.value}
          onChangeText={(text) => setSocialname({ value: text, error: '' })}
          error={!!Socialname.error}
          errorText={Socialname.error}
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
        <Button mode="contained" onPress={onLoginPressed}>
          Connexion
        </Button>
        <View style={styles.row}>
          <Text>Vous n'avez pas encore de compte ?</Text>
          <TouchableOpacity onPress={() => navigation.replace('RegisterScreen')}>
            <Text style={styles.link}>Inscription</Text>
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
