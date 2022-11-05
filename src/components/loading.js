import { ActivityIndicator,View, StyleSheet } from "react-native";

export default function Loading(col){
    return (
        <View style={styles.loadingScreen}>
            {
                col.col==undefined ?
                <ActivityIndicator size={46} color={'#00A6DB'} />
                :
                <ActivityIndicator size={46} color={'white'} />
            }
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