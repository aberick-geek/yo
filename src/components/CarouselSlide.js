import React, { useState, useEffect } from 'react';
import { View, Image, Text, StyleSheet, ScrollView, Platform, TouchableOpacity, FlatList, Dimensions } from "react-native"

const SRC_WIDTH = Dimensions.get('window').width
const CARD_LENGTH = SRC_WIDTH*0.8
const SPACING = SRC_WIDTH*0.02
const SIDECARD_LENGTH = (SRC_WIDTH*0.18)/2

function Item(){
    return(
        <View style={styles.Item}>
            <Image 
                source={require('../../assets/icon.png')}
                style={styles.ItemImage}
            />
        </View>
    )
}

export default function CarouselSlide({DATA}){
    return(
            <FlatList 
                horizontal={true}
                data={DATA}
                renderItem={()=>{
                    return(
                        <Item />
                    )
                }}
                keyExtractor={(item)=>item.id}
            />
    )
}

const styles = StyleSheet.create({
    Item: {
        width: CARD_LENGTH,
        height: 250
    },
    ItemImage: {
        width: '100%',
        height: '100%'
    }
}
)