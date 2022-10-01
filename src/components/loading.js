import { ActivityIndicator,View, StyleSheet } from "react-native";

export default function Loading(){
    return (
        <View style={styles.loadingScreen}>
            <ActivityIndicator size={60} color={'#00A6DB'} />
        </View>
    )
    
}
const styles = StyleSheet.create({
    loadingScreen: {
        justifyContent: 'center',
        alignItems: 'center',
        height: '100%'
    }
})