import React from 'react'
import { Provider, Title } from 'react-native-paper'
import { createStackNavigator } from '@react-navigation/stack'
import { theme } from '../core/theme'
import { ListeEvent, MainEvent, OptionAccountPromoteur } from './comptePromoteur'
const Stack = createStackNavigator()

export default function MainPromoteur() {
  return (
    <Provider theme={theme}>
      <Stack.Navigator
        initialRouteName="ListeEvent"
        screenOptions={{
          headerShown: true
        }}
      >
        <Stack.Screen name="ListeEvent" component={ListeEvent} />
        <Stack.Screen name="MainEvent" component={MainEvent} />
        <Stack.Screen name="OptionAccountPromoteur" component={OptionAccountPromoteur} 
        options={{
          Title: 'parametres',
          headerTitle: 'parametres du compte'
          }} />
      </Stack.Navigator>
    </Provider>
  )
}
