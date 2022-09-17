import React from 'react'
import Background from '../components/Background'
import Logo from '../components/Logo'
import Header from '../components/Header'
import Button from '../components/Button'
import Paragraph from '../components/Paragraph'



export default function StartScreen({ navigation }) {
  return (
    <Background>
      <Logo />
      <Header>Connexion / Inscription</Header>
      <Paragraph>
        Bienvenue ! comment souhaitez-vous rejoindre l'application ?
      </Paragraph>
      <Button
        mode="contained"
        onPress={() => navigation.navigate('LoginScreen')}
      >
        Je suis promoteur
      </Button>
      <Button
        mode="outlined"
        onPress={() => navigation.navigate('LoginScreencommercial')}
      >
        Je suis commercial
      </Button>
    </Background>
  )
}
