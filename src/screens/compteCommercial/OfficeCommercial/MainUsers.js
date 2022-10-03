import { useState, useEffect } from "react";
import { View, StyleSheet, Platform, KeyboardAvoidingView, ScrollView, TouchableOpacity } from "react-native";
import TextInput from "../../../components/TextInput";
import ListEmpty from "../../../components/ListEmpty";
import ListPeople from "../../../components/ListPeople";
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/FontAwesome5';
import Loading from "../../../components/loading";

export default function MainUsers({navigation}) {
    const [searchFocus, setSearchFocus] = useState(false)
    const [data, setData] = useState([])
    const [dataFilter, setDataFilter] = useState(data)
    const [load, setLoad] = useState(true);
    const navigateur = useNavigation()
    navigateur.setOptions({
        tabBarBadge: data.length 
    })
    const search = (text) => {
        setDataFilter(
        data.filter((i) => i.title.toLowerCase().includes(text.toLowerCase()))
        )
    }
    useEffect(() => { setDataFilter(data) }, [data])
    return (
        <KeyboardAvoidingView>
            <View style={styles.container}>
            <View style={styles.searchBox}>
                    <TextInput
                    style={styles.search }
                    onChangeText={(text) => {
                        //search(text)
                        search(text);
                    }}
                    onFocus = {()=>setSearchFocus(!searchFocus)}
                    onBlur = {()=>setSearchFocus(!searchFocus)}
                    placeholder="rechercher..."
                    />
                    <TouchableOpacity style={ styles.refresh } onPress={()=>setLoad(!load)}>
                        <Ionicons name={'redo'} size={22} />
                    </TouchableOpacity>
                </View>
                <View style={styles.ListOfPoeple}>
                {load ?
                (
                    <ScrollView style={styles.scrollContainer}>
                    {dataFilter.length===0 ? 
                        <ListEmpty subject="Aucun visiteur n'a été enregistré" addSubject /> : <ListPeople Data={dataFilter} navigator={navigation} />}
                    </ScrollView>):
                <Loading />
                }
                </View>
            </View>
        </KeyboardAvoidingView>
    )
}
const styles = StyleSheet.create({
    container: {
        height: Platform.OS === 'ios' ? '100%' : '100%',
        backgroundColor: 'white',
    },
    scrollContainer: {
        height: '100%'
    },
    searchBox: {
        paddingHorizontal: 10,
        backgroundColor: 'white',
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        alignItems: 'center',
        marginHorizontal:5,
    },
    search: {
    height: Platform.OS === 'ios' ? 30 : 35,
    width: '90%',
    alignSelf: 'flex-start',
    },
    refresh : {
        position: 'absolute',
        right: 16
    },
    ListOfPoeple: {
        height: '90%',
        backgroundColor: 'white'
    },
    
    inputText: {
        width: Platform.OS === 'ios' ? '100%' : '100%',
        height: 40
    },
})
