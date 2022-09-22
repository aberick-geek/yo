import React from 'react'
import { View, StyleSheet, Text } from 'react-native'
import { TextInput as Input } from 'react-native-paper'
import { theme } from '../core/theme'
import DateTimePicker from '@react-native-community/datetimepicker';

export default function DateInput({ errorText, date, dateDebut, description, setDate }) {
    const onChange = (event, selectedDate) => {
        const currentDate = selectedDate;
        setDate(currentDate);
    };
    return (
        <View style={styles.container}>
            <DateTimePicker
                testID="dateTimePicker"
                dateFormat='day month year'
                value={date}
                mode='date'
                is24Hour={false}
                minimumDate={dateDebut}
                onChange={onChange}
            />
            {description && !errorText ? (
                <Text style={styles.description}>{description}</Text>
            ) : null}
            {errorText ? <Text style={styles.error}>{errorText}</Text> : null}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
        marginVertical: 12,
    },
    input: {
        backgroundColor: theme.colors.surface,
        borderRadius: 50,
    },
    description: {
        fontSize: 13,
        color: theme.colors.secondary,
        paddingTop: 8,
    },
    error: {
        fontSize: 13,
        color: theme.colors.error,
        paddingTop: 8,
    },
    datePickerStyle: {
        width: 100
    }
})
