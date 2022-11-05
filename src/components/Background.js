import React from 'react'
import { ImageBackground, StyleSheet, KeyboardAvoidingView, ScrollView, View } from 'react-native'
import { theme } from '../core/theme'

export default function Background({ children }) {
  return (
    <ImageBackground
      opacity={0.0}
      // source={require('../assets/bac.jpg')}
      // resizeMode="repeat"
      style={styles.background}
    >
    <KeyboardAvoidingView style={styles.container}>
    <ScrollView style={{width: '100%', height: '100%'}} contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}>
      <View style={{width: '100%', alignItems: 'center', paddingVertical: 20, justifyContent: 'center', alignSelf: 'center', height: '100%'}}>
      {children}
      </View>
    </ScrollView>
    </KeyboardAvoidingView>
    </ImageBackground>
  )
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    backgroundColor: theme.colors.surface,
    opacity: 2,
    alignItems: "center",
    justifyContent: "center"
  },
  container: {
    flex: 1,
    width: '100%',
    maxWidth: 340,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
})
