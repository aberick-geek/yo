import { View, Text } from "react-native";
import React, { useState, useEffect, useCallback } from 'react';
import { useFocusEffect } from "@react-navigation/native";


export default function Statistiques({navigation}){
    const [focused, setFocused] = useState(true);
    useFocusEffect(
        useCallback(()=>{
            console.log(focused)
        },[])
    )
    return(
        <View>
            <Text>EventContainer</Text>
        </View>
    )
}