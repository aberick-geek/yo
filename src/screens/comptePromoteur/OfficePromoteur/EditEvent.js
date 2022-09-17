import React, { useState } from 'react'
import { View, Text, StyleSheet, ScrollView } from "react-native";
import Background from '../../../components/Background'
import Header from '../../../components/Header'
import TextInput from "../../../components/TextInput";
import DateInput from "../../../components/DateInput";
import { Keyboard } from 'react-native';

export default function EditEvent() {
    const [name, setName] = useState({ value: '', error: '' })
    const [dateDebut, setDateDebut] = useState(new Date());
    const [dateFin, setDateFin] = useState(new Date());
    const [description, setDescription] = useState('');
    const [show, setShow] = useState(false);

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
                        <View style={styles.dateDebut}>
                            <TextInput
                                label="Date Debut"
                                style={styles.inputDate}
                                value={dateDebut.toLocaleString()}
                                onFocus={() => { setShow(true) }}
                                onBlur={() => { setShow(false) }}
                            />
                            {show && (<DateInput date={dateDebut} setDate={setDateDebut} />)}
                        </View>
                        <View style={styles.dateFin}>
                            <TextInput
                                label="Date Fin"
                                style={styles.inputDate}
                                value={dateFin.toLocaleString()}
                                onFocus={() => {
                                    setShow(true)
                                    Keyboard.dismiss()
                                }}
                            />
                            {show && (<DateInput date={dateFin} dateDebut={dateDebut} setDate={setDateFin} />)}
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
    container: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'flex-start'
    },
    inputText: {
        width: 290
    },
    dateContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    inputDate: {
        width: 120,
        marginHorizontal: 10
    }
})