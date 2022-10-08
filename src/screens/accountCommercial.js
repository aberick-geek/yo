import React from 'react'
import { Provider } from 'react-native-paper'
import { createStackNavigator } from '@react-navigation/stack'
import { theme } from '../core/theme'
import { ListeEventCommercial, MainEventCommercial , OptionAccountCommercial } from './compteCommercial'
const Stack = createStackNavigator()

export default function MainPromoteur({id}) {
  return (
    <Provider theme={theme}>
      <Stack.Navigator
        initialRouteName="ListeEventCommercial"
        screenOptions={{
          headerShown: true
        }}
      >
        <Stack.Screen name="ListeEventCommercial" component={ListeEventCommercial} initialParams={{Id: id}} />
        <Stack.Screen name="MainEventCommercial" component={MainEventCommercial} initialParams={{Id: id}} />
        <Stack.Screen name="OptionAccountCommercial" component={OptionAccountCommercial} 
        options={{
          Title: 'parametres',
          headerTitle: 'parametres du compte'
          }}
          initialParams={{Id: id}}
          />
      </Stack.Navigator>
    </Provider>
  )
}
