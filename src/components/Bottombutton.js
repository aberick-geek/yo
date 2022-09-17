import { StyleSheet, Text, TouchableOpacity, View, Platform } from "react-native"

export default function Bottombutton({ subject, ...props }) {
    return (
        <View>
            <TouchableOpacity {...props}>
                <Text style={styles.Add_event}>+ Ajouter un {subject}</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    Add_event: {
        height: 25,
        marginBottom: 10,
        color: '#00A6DB',
        marginTop: Platform.OS === 'android' ? 20 : 300,
        fontSize: Platform.OS === 'android' ? 15 : 20,
    },
})