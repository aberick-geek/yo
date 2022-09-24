import { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import TextInput from "../../../components/TextInput";
import ListEmpty from "../../../components/ListEmpty";

export default function MainUsers() {
    const [searchFocus, setSearchFocus] = useState(false)
    const [dataFilter, setDataFilter] = useState(data)
    const [data, setData] = useState()
    const search = (text) => {
        setDataFilter(
        data.filter((i) => i.title.toLowerCase().includes(text.toLowerCase()))
        )
    }
    return (
        <View>
            <View style={styles.searchBox}>
                <TextInput
                style={[styles.search, {width: searchFocus? '100%' : Platform.OS === 'ios' ? 210 : 170,}]}
                onChangeText={(text) => {
                    //search(text)
                    console.log(text);
                }}
                onFocus = {()=>setSearchFocus(!searchFocus)}
                onBlur = {()=>setSearchFocus(!searchFocus)}
                placeholder="rechercher..."
                />
            </View>
            <View style={styles.ListOfPoeple}>
                <ListEmpty subject="commercial" addSubject />
            </View>
        </View>
    )
}
const styles = StyleSheet.create({
    searchBox: {
        paddingLeft: 10,
        marginRight: 10,
        borderRadius: 15
    },
    search: {
    height: Platform.OS === 'ios' ? 30 : 35,
    },
})
