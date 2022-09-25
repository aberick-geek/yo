import React from 'react'
import { Provider } from 'react-native-paper'
import { createStackNavigator } from '@react-navigation/stack'
import { theme } from '../core/theme'
import { ListeEventCommercial} from './compteCommercial'
import { MainEventCommercial } from './comptePromoteur'
const Stack = createStackNavigator()

export default function MainPromoteur() {
  return (
    <Provider theme={theme}>
      <Stack.Navigator
        initialRouteName="ListeEventCommercial"
        screenOptions={{
          headerShown: true
        }}
      >
        <Stack.Screen name="ListeEventCommercial" component={ListeEventCommercial} />
        <Stack.Screen name="MainEventCommercial" component={MainEventCommercial} />
      </Stack.Navigator>
    </Provider>
  )
}
