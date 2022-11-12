import { View, Text } from "react-native";
import React, { useState, useEffect, useCallback } from 'react';
import { useFocusEffect } from "@react-navigation/native";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../../../config/firebase";


export default function Statistiques({navigation}){
    const [data, setData] = useState('Hey !!!');
    useEffect(() => {
        const unsuscriber = onSnapshot(doc(db,'Promoteurs','lPsxObhtk74GDgCZu59B','evenement','aSkLJ3vDSD82AmBIU6ju'), (document) => {
            console.log('document:', document)
            setData(document.data()?.Description)
        })
        return () => {
            unsuscriber();
        };
    }, []);
    return(
        <View>
            <Text>{data}</Text>
        </View>
    )
}