import React from 'react'
import { Provider } from 'react-native-paper'
import { NavigationContainer } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'
import { theme } from '../core/theme'
import {
    ListeEvent,
    MainEvent
} from './comptePromoteur'
import { title } from 'process'
import Header from '../components/Header'

const Stack = createStackNavigator()

export default function MainPromoteur(){
    return(
    <Provider theme={theme}>
        <NavigationContainer>
            <Stack.Navigator
            initialRouteName="ListeEvent"
            screenOptions={{
                headerShown: true,
            }}
            >
            <Stack.Screen name="ListeEvent" component={ListeEvent}/>
            <Stack.Screen name="MainEvent" component={MainEvent} />
            </Stack.Navigator>
        </NavigationContainer>
    </Provider>
    )
}