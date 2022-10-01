import { useState, useEffect } from "react";
import { View, Text, StyleSheet, Platform, KeyboardAvoidingView, ScrollView, TouchableOpacity } from "react-native";
import TextInput from "../../../components/TextInput";
import ListEmpty from "../../../components/ListEmpty";
import ListPeople from "../../../components/ListPeople";
import { useNavigation } from '@react-navigation/native'
import Bottombutton from "../../../components/Bottombutton";
import { BottomSheet } from 'react-native-btr';
import Button from "../../../components/Button";
import Ionicons from 'react-native-vector-icons/FontAwesome5';
import { SocialIcon } from 'react-native-elements';
import { phoneValidator } from "../../../helpers/phoneValidator";

export default function MainUsers({navigation}) {
    const [searchFocus, setSearchFocus] = useState(false)
    const [data, setData] = useState([
        {
          id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
          title: 'Festival des couloirs',
          subtitle: "Créé il y'a 2 minutes",
        },
        {
          id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
          title: 'Festival Fomaric',
          subtitle: "Créé il y'a 2 minutes",
        },
        {
          id: 'bd7acbea-c1b7-46c2-aed5-3ad53abb28ba',
          title: 'Festival des couloirs',
          subtitle: "Créé il y'a 2 minutes",
        },
        {
          id: '3ac68afc-c675-48d3-a4f8-fbd91aa97f63',
          title: 'Festival Fomaric',
          subtitle: "Créé il y'a 2 minutes",
        },
        {
            id: 'bd7albea-c1b1-46c2-aed5-3ad53abb28ba',
            title: 'Festival des couloirs',
            subtitle: "Créé il y'a 2 minutes",
          },
          {
            id: '3ac687fc-c605-48d3-a4f8-fbd91aa97f63',
            title: 'Festival Fomaric',
            subtitle: "Créé il y'a 2 minutes",
          },
          {
            id: 'bd7acpea-c1b1-46c2-aed5-3ad53abb28ba',
            title: 'Festival des couloirs',
            subtitle: "Créé il y'a 2 minutes",
          },
          {
            id: '2ac68afc-c605-48d3-a4f8-fbd91aa97f63',
            title: 'Festival Fomaric',
            subtitle: "Créé il y'a 2 minutes",
          }
      ])
    const [dataFilter, setDataFilter] = useState(data)
    const [visible, setVisible] = useState(false);
    const [visibleShare, setVisibleShare] = useState(false);
    const [telCommercial, setTelCommercial] = useState({ value: '', error: '' });
    const navigateur = useNavigation()
    navigateur.setOptions({
        tabBarBadge: data.length 
    })
    const search = (text) => {
        setDataFilter(
        data.filter((i) => i.title.toLowerCase().includes(text.toLowerCase()))
        )
    }
    const toggleBottomNavigationView = () => {
        //Toggling the visibility state of the bottom sheet
        setVisible(!visible);
    };
    const toggleBottomNavigationViewShare = () => {
        //Toggling the visibility state of the bottom sheet
        setVisibleShare(!visibleShare);
    };
    const createLink = () => {
        const phoneError = phoneValidator(telCommercial.value)
        if(phoneError){
            setTelCommercial({ ...telCommercial, error: phoneError })
        }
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
                </View>
                <View style={styles.ListOfPoeple}>
                    <ScrollView style={styles.scrollContainer}>
                    {dataFilter.length===0 ? 
                        <ListEmpty subject="commercial" addSubject /> : <ListPeople Data={dataFilter} navigator={navigation} />}
                    </ScrollView>
                </View>
                <View style={styles.bottomView}>
                    <Bottombutton style={styles.bottombutton} subject={'commercial'} onPress={toggleBottomNavigationView} />
                </View>
                <BottomSheet
                    visible={visible}
                    //setting the visibility state of the bottom shee
                    onBackButtonPress={toggleBottomNavigationView}
                    //Toggling the visibility state on the click of the back botton
                    onBackdropPress={toggleBottomNavigationView}
                    //Toggling the visibility state on the clicking out side of the sheet
                >
                    <View style={styles.bottomCreateCommercial}>
                        <View style={styles.bottomHeader}>
                            <Text style={styles.bottomHeaderText}>Ajouter un commercial</Text>
                        </View>
                        <View style={styles.bottomBody}>
                            <TextInput
                                label="Numero du commercial"
                                style={styles.inputText}
                                keyboardType={'numeric'}
                                maxLength={9}
                                blurOnSubmit={true}
                                value = {telCommercial.value}
                                error={!!telCommercial.error}
                                errorText={telCommercial.error}
                                onChangeText={(text) => setTelCommercial({ value: text, error: '' })}
                            />
                            {true ? 
                            <View style={styles.commercialNumber}>
                                <Text>bd7acbea-c1b1-46c2-aed5-3ad53abb28ba</Text>
                                <TouchableOpacity onPress={toggleBottomNavigationViewShare}>
                                    <Ionicons name={'share'} size={20} />
                                </TouchableOpacity>
                                <TouchableOpacity onPress={()=>console.log('bd7acbea-c1b1-46c2-aed5-3ad53abb28ba')}>
                                    <Ionicons name={'copy'} size={20} />
                                </TouchableOpacity>
                            </View>:null}
                            <Button mode="contained" onPress={() => { createLink() }}>
                                Creer
                            </Button>
                        </View>
                        <BottomSheet
                            visible={visibleShare}
                            //setting the visibility state of the bottom shee
                            onBackButtonPress={toggleBottomNavigationViewShare}
                            //Toggling the visibility state on the click of the back botton
                            onBackdropPress={toggleBottomNavigationViewShare}
                            //Toggling the visibility state on the clicking out side of the sheet
                        >
                            {/*Bottom Sheet inner View*/}
                            <View style={styles.bottomNavigationView}>
                                <View
                                style={{
                                    flex: 1,
                                    flexDirection: 'column',
                                    justifyContent: 'space-between',
                                }}>
                                <Text
                                    style={{
                                    textAlign: 'center',
                                    padding: 20,
                                    fontSize: 20,
                                    }}>
                                    Partager sur
                                </Text>
                                <View style={{ flex: 1, flexDirection: 'row' }}>
                                    <SocialIcon
                                    //Social Icon using react-native-elements
                                    type="twitter"
                                    //Type of Social Icon
                                    onPress={() => {
                                        //Action to perform on press of Social Icon
                                        toggleBottomNavigationViewShare();
                                        console.log('twitter');
                                    }}
                                    />
                                    <SocialIcon
                                    type="facebook"
                                    onPress={() => {
                                        toggleBottomNavigationViewShare();
                                        console.log('facebook');
                                    }}
                                    />
                                    <SocialIcon
                                    type="instagram"
                                    onPress={() => {
                                        toggleBottomNavigationViewShare();
                                        console.log('instagram');
                                    }}
                                    />
                                </View>
                                <View style={{ flex: 1, flexDirection: 'row' }}>
                                    <SocialIcon
                                    type="telegram"
                                    iconColor="#DEdAde"
                                    iconSize={52}
                                    onPress={() => {
                                        toggleBottomNavigationViewShare();
                                        console.log('telegram');
                                    }}
                                    />
                                    <SocialIcon
                                    type="whatsapp"
                                    onPress={() => {
                                        toggleBottomNavigationViewShare();
                                        console.log('instagram');
                                    }}
                                    />
                                </View>
                                </View>
                            </View>
                        </BottomSheet>
                    </View>
                </BottomSheet>
            </View>
        </KeyboardAvoidingView>
    )
}
const styles = StyleSheet.create({
    container: {
        height: Platform.OS === 'ios' ? '100%' : '96%',
        backgroundColor: 'white',
    },
    scrollContainer: {
        height: '100%'
    },
    searchBox: {
        paddingHorizontal: 10,
        marginRight: 10,
        backgroundColor: 'white',
        width: '100%'
    },
    search: {
    height: Platform.OS === 'ios' ? 30 : 35,
    width: '100%',
    alignSelf: 'flex-end'
    },
    ListOfPoeple: {
        height: '90%',
        backgroundColor: 'white'
    },
    bottombutton: {
        height: Platform.OS === 'ios' ? '5%' : '5%',
        position: 'absolute',
        bottom: Platform.OS === 'ios' ? 120 : 0,
        backgroundColor: 'white',
        paddingBottom: 1,
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
        bottomView: {
        justifyContent: 'center',
        paddingBottom: Platform.OS === 'android' ? 30 : 0,
        paddingTop: Platform.OS === 'android' ? 20 : 0,
        backgroundColor: 'white'
    },
    bottomCreateCommercial: {
        height: '40%',
        backgroundColor: 'white',
        borderTopRightRadius: 10,
        borderTopLeftRadius: 10,
        paddingHorizontal: 10,
        alignItems: 'center'
    },
    bottomHeader: {
        height: '20%',
        width: '80%',
        borderBottomColor: '#DADADA',
        borderBottomWidth: 1,
        marginHorizontal: 10,
        justifyContent: 'center',
        alignItems: 'center'
    },
    bottomHeaderText: {
        fontSize: 20,
        fontWeight: '500',
        color: 'gray',
    },
    bottomBody: {
        alignItems: 'center',
        width: '100%',
        marginTop: 10
    },
    inputText: {
        width: Platform.OS === 'ios' ? '100%' : '100%',
        height: 40
    },
    commercialNumber: {
        marginVertical: 10,
        width: '100%',
        paddingHorizontal: 10,
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
      bottomNavigationView: {
        backgroundColor: '#fff',
        width: '100%',
        height: 250,
        justifyContent: 'center',
        alignItems: 'center',
        borderTopRightRadius: 10,
        borderTopLeftRadius: 10,
    },
})
