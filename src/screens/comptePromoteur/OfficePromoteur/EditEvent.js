import React, { useState } from 'react'
import { View, Text, StyleSheet, ScrollView, Platform } from "react-native";
import Background from '../../../components/Background'
import Header from '../../../components/Header'
import TextInput from "../../../components/TextInput";
import DateInput from "../../../components/DateInput";

export default function EditEvent() {
    const [name, setName] = useState({ value: '', error: '' })
    const [dateDebut, setDateDebut] = useState(new Date());
    const [dateFin, setDateFin] = useState(new Date());
    const [description, setDescription] = useState('');

    return (
        <Background>
            <ScrollView style={styles.Scrollcontainer}>
                <View style={styles.container}>
                    <Header>Informations générales</Header>
                    <TextInput
                        returnKeyType="next"
                        label="Nom de l'évènement"
                        style={styles.inputText}
                        value={name.value}
                        onChangeText={(text) => setName({ value: text, error: '' })}
                        error={!!name.error}
                        errorText={name.error}
                    />
                    <TextInput
                        label="Entrez le Lieu"
                        style={styles.inputText}
                    />
                    <TextInput
                        label="Nom du promoteur"
                        style={styles.inputText}
                    />
                    <View style={styles.dateContainer}>
                        <View style={styles.date}>
                            <DateInput date={dateDebut} setDate={setDateDebut} />
                        </View>
                        <View style={styles.date}>
                            <DateInput date={dateFin} dateDebut={dateDebut} setDate={setDateFin} />
                        </View>
                    </View>
                    <TextInput
                        label="Description"
                        multiline
                        numberOfLines={4}
                        value={description}
                        onChangeText={(description) => { setDescription(description) }}
                        style={styles.inputText}
                    />
                </View>
            </ScrollView>
        </Background>
    )
}
const styles = StyleSheet.create({
    Scrollcontainer: {
        width: '100%'
    },
    container: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'flex-start'
    },
    inputText: {
        width: Platform.OS === 'ios' ? '100%' : 85,
    },
    dateContainer: {
        backgroundColor: 'gray',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    inputDate: {
        width: 120,
        marginHorizontal: 10
    },
    date: {
        width: '50%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    labelDate: {
        backgroundColor: 'gray'
    }
})