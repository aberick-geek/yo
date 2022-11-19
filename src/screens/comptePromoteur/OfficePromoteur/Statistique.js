import { View, Text, ScrollView, StyleSheet, Dimensions, FlatList, SafeAreaView } from "react-native";
import React, { useState, useEffect, useCallback } from 'react';
import { useFocusEffect } from "@react-navigation/native";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../../../config/firebase";
import Header from "../../../components/Header";
import { theme } from "../../../core/theme";
import Slider from '@react-native-community/slider';
import Loading from "../../../components/loading";
import { generate } from "../../../helpers/generateUniqueId";
import { Button } from "react-native-paper";

const Width = Dimensions.get('screen').width
const Height = Dimensions.get('window').height

export default function Statistiques({navigation, route}){
    const [data, setData] = useState([]);
    const [number, setNumber] = useState(0);
    const [loading, setLoading] = useState(true);
    const IdEvenement = route.params.IdEvenement
    const IdPromoteur = route.params.IdPromoteur
    useEffect(() => {
        const unsuscriber = onSnapshot(doc(db,'Promoteurs',IdPromoteur,'evenement',IdEvenement), (document) => {
            console.log('document:', document.data()?.statistiques)
            setData(document.data()?.statistiques)
            setLoading(false)
        })
        return () => {
            unsuscriber();
        };
    }, []);
    return(
        <View style={{paddingHorizontal: 5, backgroundColor: '#f6f7f9', height: '100%'}}>
            <View style={styles.container}>
                <Header>Les Statistiques</Header>
                {loading ? 
                    (<View style={{width: '100%', height: '100%'}}>
                        <Loading />
                    </View>) :
                    <SafeAreaView>
                        <ScrollView>
                            {
                                data.map((item, index)=>{
                                    return (
                                        <View style={styles.table}>
                                            <View style={styles.stat}>
                                                <Text style={styles.title}>{item.type} Vendue</Text>
                                                <Text style={styles.body}>{item.nbreTicket} tickets</Text>
                                            </View>
                                            <View style={styles.stat}>
                                                <Text style={styles.title}>Solde</Text>
                                                <Text style={styles.body}>{item.total} FCFA</Text>
                                            </View>
                                        </View>
                                    )
                                })
                            }
                            <View style={styles.table}>
                                <View style={styles.stat}>
                                    <Text style={styles.title}>Total Vendue</Text>
                                    <Text style={styles.body}>{data.reduce((accumulator, item) => accumulator + item.nbreTicket, 0)} tickets</Text>
                                </View>
                                <View style={styles.stat}>
                                    <Text style={styles.title}>Solde Total</Text>
                                    <Text style={styles.body}>{data.reduce((accumulator, item) => accumulator + item.total, 0)} FCFA</Text>
                                </View>
                            </View>
                        </ScrollView>
                    </SafeAreaView>
                }
                {/* <Slider
                    style={{width: Width, height: 40}}
                    minimumValue={1}
                    maximumValue={31}
                    minimumTrackTintColor={theme.colors.primary}
                    maximumTrackTintColor="#000000"
                    onValueChange={(value)=>setNumber(value)}
                    step={1}
                />
                <Text>{number}</Text> */}
            </View>
        </View>
    )
}
const styles = StyleSheet.create({
    Scrollcontainer: {
        width: '100%',
        height: '100%',
    },
    container: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'flex-start',
        alignItems: 'center',
        width: '100%',
        height: '100%',
    },
    table: {
        marginHorizontal: 10,
        padding: 5,
        width: Width*0.95,
        borderRadius: 5,
        flexDirection: 'row',
        flex: 2
    },
    stat: {
        width: Width*0.45,
        height: Height*0.15,
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: "#D9D9D9",
        marginHorizontal: 1,
        borderTopStartRadius: 10,
        borderTopEndRadius: 10,
        paddingTop: 10,
        paddingBottom: 30,
    },
    title: {
        fontSize: 16,
        color: '#000000B2'
    },
    body: {
        fontSize: 21,
        color: 'white',
    }
})