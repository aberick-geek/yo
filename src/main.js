import React, { useState } from 'react'
import { Provider } from 'react-native-paper'
import { NavigationContainer } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'
import { theme } from './core/theme'
import {
  StartScreen,
  LoginScreen,
  RegisterScreen,
  ResetPasswordScreen,
  Dashboard,
  DashboardCommercial,
  RegisterScreencommercial,
  LoginScreencommercial
} from './screens'
import { onAuthStateChanged } from "firebase/auth"
import { auth } from "./config/firebase"


const Stack = createStackNavigator()

export default function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(false)


  onAuthStateChanged(auth, (user) => {
    if (user != null) {
      setIsLoggedIn(true)
    }else {
      setIsLoggedIn(false);
    }
  });

  return (
    <Provider theme={theme}>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="StartScreen"
          screenOptions={{
            headerShown: false,
          }}
        >
          <Stack.Screen name="RegisterScreencommercial" component={RegisterScreencommercial} />
          <Stack.Screen name="LoginScreencommercial" component={LoginScreencommercial} />
          <Stack.Screen name="StartScreen" component={StartScreen} />
          <Stack.Screen name="LoginScreen" component={LoginScreen} />
          <Stack.Screen name="RegisterScreen" component={RegisterScreen} />
          <Stack.Screen name="Dashboard" component={Dashboard} />
          <Stack.Screen name="DashboardCommercial" component={DashboardCommercial} />

          <Stack.Screen
            name="ResetPasswordScreen"
            component={ResetPasswordScreen}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  )
}
