import { View, Text, StyleSheet, Alert, Dimensions } from "react-native";
import { BarCodeScanner } from "expo-barcode-scanner";
import React, { useState, useEffect, useCallback } from 'react';
import { Button } from "react-native-paper";
import Loading from "../../../components/loading";
import { theme } from "../../../core/theme";
import ListEmpty from "../../../components/ListEmpty";
import { useFocusEffect } from "@react-navigation/native";

const Width = Dimensions.get("screen").width
const Height = Dimensions.get("screen").height

export default function Scanner() {
    const [hasPermission, setHasPermission] = useState(null);
    const [scanned, setScanned] = useState(false);
    const [scan, setScan] = useState(false);

    // useEffect(() => {
    //     (async () => {
    //     const { status } = await BarCodeScanner.requestPermissionsAsync();
    //     setHasPermission(status === 'granted');
    //     })();
    //     setScanned(true)
    // }, []);
    useFocusEffect(
        useCallback(()=>{
            (async () => {
                const { status } = await BarCodeScanner.requestPermissionsAsync();
                setHasPermission(status === 'granted');
            })();
                setScanned(true)
        },[])
    )
    const handleBarCodeScanned = ({ type, data }) => {
        if(type === 256){setScanned(false)
        setScan(true)
        console.log(type, data)
        Alert.alert("Acces Validé",`Bar code with type ${type} and data ${data} has been scanned!`,[{
            text: 'ok', onPress: () => { 
                            setScanned(true)
                            setScan(false)
                        }
        }]);}
    };
    if (hasPermission === null) {
        return (
            <View style={{height: '100%', width: '100%', justifyContent: 'center', alignItems: 'center'}}>
                <ListEmpty subject="La permission d'access a votre camera est requise"/> 
            </View>
        )
    }
    if (hasPermission === false) {
        return (
            <View style={{height: '100%', width: '100%', justifyContent: 'center', alignItems: 'center'}}>
                <ListEmpty subject="Oops!!! l'access a votre camera est refusé veuillez modifier"/> 
            </View>
        )
    }
    return (
        <View style={styles.container}>
            <View style={styles.container}>
                {scanned ?
                    (<BarCodeScanner
                        pointerEvents="box-only"
                        onBarCodeScanned={scan ? undefined : handleBarCodeScanned}
                        style={{height: '100%', width: '100%'}}
                    />)
                    :
                    <Loading />
                }
                <View style={{height: Height*0.25, width: Width*0.5, 
                    position: 'absolute', borderWidth: scanned ? 1 : 0, 
                    borderColor: theme.colors.primary, top: Height*0.25, 
                    left: Width*0.25}}>

                </View>
            </View>
        </View>
    )
}
const styles = StyleSheet.create({
    constainer: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100%',
        width: '100%',
        backgroundColor: 'white'
    }
})