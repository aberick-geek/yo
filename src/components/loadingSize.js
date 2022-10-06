import { ActivityIndicator,View, StyleSheet } from "react-native";

export default function LoadingSize({size}){
    return (
        <View style={styles.loadingScreen}>
                <ActivityIndicator size={size} color={'#00A6DB'} />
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