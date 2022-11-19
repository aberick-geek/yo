import { View, Text, StyleSheet, Alert, Dimensions } from "react-native";
import { BarCodeScanner } from "expo-barcode-scanner";
import React, { useState, useEffect, useCallback } from 'react';
import { Button } from "react-native-paper";
import Loading from "../../../components/loading";
import { theme } from "../../../core/theme";
import ListEmpty from "../../../components/ListEmpty";
import { useFocusEffect } from "@react-navigation/native";
import { selectDoc, updateDocument } from "../../../helpers/request";
import { db } from "../../../config/firebase";

const Width = Dimensions.get("window").width
const Height = Dimensions.get("screen").height

export default function Scanner({navigation, route}) {
    const [hasPermission, setHasPermission] = useState(null);
    const [scanned, setScanned] = useState(true);
    const [scan, setScan] = useState(false);
    const IdEvenement = route.params.IdEvenement
    const IdPromoteur = route.params.IdPromoteur

    // useEffect(() => {
    //     (async () => {
    //     const { status } = await BarCodeScanner.requestPermissionsAsync();
    //     setHasPermission(status === 'granted');
    //     })();
    //     setScanned(true)
    // }, []);
    useEffect(() => {
        navigation.addListener('blur', (e) => {
            setScanned(!scanned)
        })
    }, []);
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
        //  console.log(data, type)
        if(type === 256 || type === "org.iso.QRCode"){
            try {
                const datas = JSON.parse(data)
                selectDoc(db, 'Tickets',datas.ticket).then((doc)=>{
                    if(doc.status === 'valide' && doc !== null){
                        if(datas.evenement === IdEvenement && datas.promoteur === IdPromoteur){
                            updateDocument(db, 'Tickets',datas.ticket,{status : "épuisé"}, "status du ticket changé avec succes ")
                            .then(()=>{
                                Alert.alert("Acces Validé",`Ce ticket est vaide Veuillez donnée l'acces a ce visiteur`,[{
                                    text: 'ok', onPress: () => { 
                                                    setScanned(true)
                                                    setScan(false)
                                                }
                                }]);
                            }).catch((e)=>{
                                Alert.alert('Erreur !!!','Une Erreur est survenue lors de la validation de ce ticket '+ e,[{
                                    text: 'ok', onPress: () => { 
                                                    setScanned(true)
                                                    setScan(false)
                                                }
                                }])
                                console.log('Erreur: ', e)
                            })
                        }else{
                            Alert.alert('Accés refusé',`Ce Ticket est valide pour un autre évènement`,[{
                                text: 'ok', onPress: () => { 
                                                setScanned(true)
                                                setScan(false)
                                            }
                            }])
                        }
                    }else{
                        Alert.alert("Accés refusé",`Ce Ticket n'est plus valide ou alors a déjà été validé`,[{
                            text: 'ok', onPress: () => { 
                                            setScanned(true)
                                            setScan(false)
                                        }
                        }])
                    }
                }).catch((e)=>{
                    console.log('Erreur :', e)
                    Alert.alert("Erreur !!!", `Ce Ticket n'est pas valide comme ticket délivré par l'application`,[{
                        text: 'ok', onPress: () => { 
                                        setScanned(true)
                                        setScan(false)
                                    }
                    }])
                })
            } catch (error) {
                console.log("Erreur : ", error)
                Alert.alert('Accés refusé ',`Ce Ticket n'est pas valide comme ticket délivré par l'application`,[{
                    text: 'ok', onPress: () => { 
                                    setScanned(true)
                                    setScan(false)
                                }
                }])
            }
            setScanned(false)
            setScan(true)
        }
    };
    if (hasPermission === null) {
        return (
            <View style={{height: Height*0.9, width: Width*1, justifyContent: 'center', alignItems: 'center'}}>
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
                        BarCodeSize={{height: Height, width: Width}}
                        //  pointerEvents="box-only"
                        onBarCodeScanned={scan ? undefined : handleBarCodeScanned}
                        style={{height: '106%', width: '100%'}}
                    />)
                    :
                    <Loading />
                }
                <View style={{height: Height*0.08, width: Width*0.18, 
                    position: 'absolute', borderTopWidth: scanned ? 2 : 0, 
                    borderColor: theme.colors.primary, top: Height*0.2, 
                    borderLeftWidth: scanned ? 2 : 0, left: Width*0.2
                    }}>

                </View>
                <View style={{height: Height*0.08, width: Width*0.18, 
                    position: 'absolute', borderBottomWidth: scanned ? 2 : 0, 
                    borderColor: theme.colors.primary, top: Height*0.45, 
                    borderLeftWidth: scanned ? 2 : 0,left: Width*0.2
                    }}>

                </View>
                <View style={{height: Height*0.08, width: Width*0.18, 
                    position: 'absolute', borderTopWidth: scanned ? 2 : 0, 
                    borderColor: theme.colors.primary, top: Height*0.2, 
                    borderRightWidth: scanned ? 2 : 0,left: Width*0.65
                    }}>

                </View>
                <View style={{height: Height*0.08, width: Width*0.18, 
                    position: 'absolute', borderBottomWidth: scanned ? 2 : 0, 
                    borderColor: theme.colors.primary, top: Height*0.45, 
                    borderRightWidth: scanned ? 2 : 0, left: Width*0.65
                    }}>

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
        width: 100,
        backgroundColor: 'green'
    }
})