import React, { useState } from 'react'
import { View, Text, StyleSheet, ScrollView, Platform, TouchableOpacity } from "react-native"
import Background from '../../../components/Background'
import Header from '../../../components/Header'
import TextInput from "../../../components/TextInput"
import Button from "../../../components/Button"
import DateTimePickerModal from "react-native-modal-datetime-picker"
import Ionicons from 'react-native-vector-icons/FontAwesome5'

export default function EditEvent() {
    const [name, setName] = useState({ value: '', error: '' })
    const [dateDebut, setDateDebut] = useState(new Date());
    const [dateFin, setDateFin] = useState(new Date());
    const [dateDebutString, setDateDebutString] = useState('');
    const [dateFinString, setDateFinString] = useState('');
    const [description, setDescription] = useState('');
    const [isDatePickerVisibleDebut, setDatePickerVisibilityDebut] = useState(false)
    const [isDatePickerVisibleFin, setDatePickerVisibilityFin] = useState(false)

    const showDatePickerDebut = () => {
        setDatePickerVisibilityDebut(true);
    }
    const showDatePickerFin = () => {
        setDatePickerVisibilityFin(true);
    }

    const hideDatePickerDebut = () => {
        setDatePickerVisibilityDebut(false);
    }

    const hideDatePickerFin = () => {
        setDatePickerVisibilityFin(false);
    }

    const handleConfirmFin = (date) => {
        setDateFin(date)
        setDateFinString(date.toUTCString())
        hideDatePickerFin()
    }
    const handleConfirmDebut = (date) => {
        setDateDebut(date)
        setDateDebutString(date.toUTCString())
        hideDatePickerDebut();
    }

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
                    <View style={styles.date}>
                        <TextInput
                            label="date debut"
                            value={dateDebutString}
                            showSoftInputOnFocus={false}
                            onTouchStart={() => {
                                showDatePickerDebut()
                            }}
                        />
                        <DateTimePickerModal
                            isVisible={isDatePickerVisibleDebut}
                            mode="datetime"
                            locale="fr_FR"
                            minimumDate={new Date()}
                            maximumDate={dateFinString ? dateFin : undefined}
                            onConfirm={handleConfirmDebut}
                            onCancel={hideDatePickerDebut}
                        />
                    </View>
                    <View style={styles.date}>
                        <TextInput
                            label="date fin"
                            value={dateFinString}
                            showSoftInputOnFocus={false}
                            pointerEvents="none"
                            onTouchStart={() => {
                                showDatePickerFin()
                            }}
                        />
                        <DateTimePickerModal
                            isVisible={isDatePickerVisibleFin}
                            mode="datetime"
                            locale="fr_FR"
                            minimumDate={dateDebut}
                            onConfirm={handleConfirmFin}
                            onCancel={hideDatePickerFin}
                        />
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
                <View style={styles.galerie}>
                    <TouchableOpacity onPress={() => { console.log('ok') }}>
                        <View style={styles.galerieLabel}>
                            <View style={styles.textLabel}>
                                <Text style={styles.textGalerie}>Galerie</Text>
                            </View>
                            <View style={styles.pickerPicture}>
                                <View style={styles.iconPicture}>
                                    <Ionicons name='cloud-download-alt' size={32} />
                                </View>
                                <Text>importer des photos de l'évènements</Text>
                            </View>
                        </View>
                    </TouchableOpacity>
                </View>
                <View style={styles.pushButton}>
                    <Button mode="contained" onPress={() => { console.log('ok'); }}>
                        Publier
                    </Button>
                </View>
            </ScrollView>
        </Background>
    )
}
const styles = StyleSheet.create({
    Scrollcontainer: {
        width: '100%'
    },
    galerie: {
        width: '100%',
        justifyContent: 'center'
    },
    galerieLabel: {
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'gray',
        borderRadius: 5,
        marginVertical: 5,
        padding: 10
    },
    textLabel: {
        width: '100%',
        alignItems: 'flex-start'
    },
    pickerPicture: {
        width: '100%',
        height: 100,
        justifyContent: 'center',
        alignItems: 'center'
    },
    textGalerie: {
        color: 'gray',
        fontWeight: '600',
        fontSize: 15
    },
    container: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%'
    },
    inputText: {
        width: Platform.OS === 'ios' ? '100%' : '100%',
    },
    dateContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    inputDate: {
        width: 120,
        marginHorizontal: 10
    },
    date: {
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        marginHorizontal: 10
    },
    pushButton: {
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center'
    }
})