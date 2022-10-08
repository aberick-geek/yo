import { useState, useEffect } from "react";
import { View, Text, StyleSheet, Alert, Platform, SafeAreaView, KeyboardAvoidingView, ScrollView, TouchableOpacity } from "react-native";
import TextInput from "../../../components/TextInput";
import ListEmpty from "../../../components/ListEmpty";
import ListPeople from "../../../components/ListPeople";
import { useIsFocused, useNavigation } from '@react-navigation/native'
import Bottombutton from "../../../components/Bottombutton";
import { BottomSheet } from 'react-native-btr';
import Button from "../../../components/Button";
import Ionicons from 'react-native-vector-icons/FontAwesome5';
import { SocialIcon } from 'react-native-elements';
import { emailValidator } from "../../../helpers/emailValidator";
import { insertDoc, checkDocCond, selectDoc, checkDocConds, selectSubDoc, updateDocument } from "../../../helpers/request";
import { db } from "../../../config/firebase";
import Loading from "../../../components/loading";
import {Clipboard, Linking} from 'react-native';

export default function MainUsers({navigation, route}) {
    const isFocused = useIsFocused()
    const IdEvenement = route.params.IdEvenement
    const IdPromoteur = route.params.IdPromoteur
    const [searchFocus, setSearchFocus] = useState(false)
    const [data, setData] = useState([])
    const [dataFilter, setDataFilter] = useState(data)
    const [visible, setVisible] = useState(false);
    const [visibleShare, setVisibleShare] = useState(false);
    const [link, setLink] = useState(false);
    const [linkLoading, setLinkLoading] = useState(false);
    const [tokenId, setTokenId] = useState('');
    const [refresh, setRefresh] = useState(true);
    const [load, setLoad] = useState(true);
    const [emailCommercial, setEmailCommercial] = useState({ value: '', error: '' });
    const navigateur = useNavigation()
    const [copiedText, setCopiedText] = useState('')
    const [statusEvent, setStatusEvent] = useState(false)

    const copyToClipboard = () => {
        Clipboard.setString(tokenId)
        console.log('ok')
        alert("Texte copié avec succes")
    }
    
    const fetchCopiedText = async () => {
    const text = await Clipboard.getString()
    setCopiedText(text)
    }
    navigateur.setOptions({
        tabBarBadge: data.length 
    })
    const search = (text) => {
        setDataFilter(
        data.filter((i) => i.Nom.toLowerCase().includes(text.toLowerCase()))
        )
    }
    const toggleBottomNavigationView = () => {
        //Toggling the visibility state of the bottom sheet
        setVisible(!visible);
        setLink(false)
        setEmailCommercial({value:'', error:''})
    };
    const toggleBottomNavigationViewShare = () => {
        //Toggling the visibility state of the bottom sheet
        setVisibleShare(!visibleShare);
    };
    const createLink = () => {
        setLinkLoading(false)
        const emailError = emailValidator(emailCommercial.value)
        if(emailError){
            setEmailCommercial({ ...emailCommercial, error: emailError })
        }else{
            if(statusEvent){
                const commercialCheck = false
                checkDocConds(db,'Tokens','emailCommercial',emailCommercial.value,'IdEvenement',IdEvenement).then((result)=>
                {
                    if(result.length == 0) {
                        let data = {
                            emailCommercial: emailCommercial.value,
                            IdPromoteur: IdPromoteur,
                            IdEvenement: IdEvenement,
                            status: 'wait',
                            valide: true,
                            date: new Date().toUTCString()
                        }
                        setLink(true)
                        insertDoc(db,'Tokens',data,'lien généré avec success').then((result)=> {
                            setTokenId(result)
                            setLinkLoading(true)
                        })
                    } else if(result.length == 1){
                        result.forEach((elt)=> {
                            setLink(true)
                            setTokenId(elt.id)
                            setLinkLoading(true)
                        })
                    } else {
                        Alert.alert('une erreur est survenue lors de la creation du lien pour ce commercial','veuillez reprendre le procesus')
                    }
                }
                )
            }else{
                Alert.alert('Attention !!!',"Vous ne pouvez pas joindre un commercial tant que l'évènement n'est pas publié")
            }
        }
    }
    const checkOption = (IdComm) => {
        Alert.alert('Options','Que souhaitez vous faire de ce commercial',[
            {
                text: 'Rien',
                style: 'cancel'
            },
            {
                text: 'Le désactiver', onPress: () => {
                    Alert.alert('Attention !!!',"Cete action est irreversible. Voulez vous vraiment allé au bout ?",[
                        {
                            text: 'Annulé',
                            style: 'cancel'
                        },
                        {
                            text: 'Oui Le désactiver', onPress: () => {
                                checkDocConds(db,'Tokens','IdCommercial',IdComm,'IdEvenement',IdEvenement).then((token)=>{
                                    if(token.length !== 1){
                                        Alert.alert('Erreur',"Attention ! une érreur c'est produite veuillez recharger la page")
                                    }else{
                                        token.forEach((link)=>{
                                            updateDocument(db,'Tokens',link.id,{status:'bloked',valide: false},"Acces bloqué avec success").then(()=>{
                                                setLoad(!load)
                                            })   
                                        })
                                    }
                                })
                            }
                        }
                    ])
                }
            }
        ])
    }
    useEffect(()=>{
        setRefresh(false)
        const list = []
        checkDocConds(db, 'Tokens', 'IdEvenement',IdEvenement,'status','accept').then((result)=>{
            result.forEach((elt, index)=>{
                selectDoc(db, 'Commercial', elt.data().IdCommercial).then((res)=>{
                    list.push({dateAjout: elt.data().date, ...res})
                    if(index == result.length - 1){
                    setData(list)
                    setDataFilter(list)
                    setRefresh(true)
                    }
                }).catch((e)=>{
                    console.log(e)
                })
            })
            if(result.length == 0){
                setRefresh(true)
            }
        })
        selectSubDoc(db,'Promoteurs','Evenement trouvé', IdPromoteur,'evenement',IdEvenement).then((event)=>{
            if(event.status !== 'publié'){
                setStatusEvent(false)
            }else{
                setStatusEvent(true)
            }
        })
    },[isFocused,load])
    return (
        <KeyboardAvoidingView style={{backgroundColor: 'white'}}>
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
                {(refresh || !isFocused) ?
                (
                    <ScrollView style={styles.scrollContainer}>
                    {dataFilter.length===0 ? 
                        <ListEmpty subject="Aucun commercial trouver" addSubject /> : (
                            <SafeAreaView style={styles.containers}>
                                {
                                    dataFilter.map((item, index) => (
                                    <TouchableOpacity key={item.id} onLongPress={() => {
                                        checkOption(item.id)
                                    }
                                    }>
                                        <View style={styles.itemContainer}>
                                        <View style={styles.ChevronIcon}>
                                            <Ionicons name='user-tie' size={35} color={'#DADADA'} />
                                        </View>
                                        <View style={styles.itemRender}>
                                            <View>
                                            <Text numberOfLines={1} style={styles.title}>{item.Nom}</Text>
                                            </View>
                                            <View>
                                            <Text numberOfLines={1} style={styles.subtitle}>ajouté {item.dateAjout}</Text>
                                            </View>
                                        </View>
                                        </View>
                                    </TouchableOpacity>
                                    ))
                                }
                            </SafeAreaView>   
                        //<ListPeople Data={dataFilter} navigator={navigation} />
                        )}
                    </ScrollView>):
                <Loading />
                }
                </View>
                    <View style={styles.bottomView}>
                    <Bottombutton style={styles.bottombutton} subject={'joindre un commercial'} onPress={toggleBottomNavigationView} />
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
                                label="Email du commercial"
                                style={styles.inputText}
                                blurOnSubmit={true}
                                value = {emailCommercial.value}
                                error={!!emailCommercial.error}
                                errorText={emailCommercial.error}
                                autoCapitalize="none"
                                autoCompleteType="email"
                                textContentType="emailAddress"
                                keyboardType="email-address"
                                onChangeText={(text) => setEmailCommercial({ value: text, error: '' })}
                            />
                            {link ? 
                                (
                                linkLoading ?
                                    (
                                    <View style={{width: '100%'}}>
                                        <View style={styles.commercialNumber}>
                                            <Text>yo://https:{tokenId}</Text>
                                            <View style={{flexDirection: 'row', width: 50, justifyContent: 'space-between'}}>
                                                <TouchableOpacity onPress={toggleBottomNavigationViewShare}>
                                                    <Ionicons name={'share'} color={'#00A6DB'} size={20} />
                                                </TouchableOpacity>
                                                <TouchableOpacity onPress={copyToClipboard}>
                                                    <Ionicons name={'copy'} color={'#8ddbd0'} size={20} />
                                                    
                                                </TouchableOpacity>
                                            </View>
                                        </View>
                                        <View style={styles.commercialNumberInformation}>
                                            <Ionicons name={'exclamation'} size={20} />
                                            <View style={{paddingVertical:2,paddingHorizontal: 10,width:'100%'}}>
                                                <Text> Le commercial n'aura access a l'évènement que lorsqu'il entrera ce code au moment où il voudra ajouter un évènementa sa liste</Text>
                                            </View>
                                        </View>
                                    </View>):
                                    <View style={styles.linkLoading}>
                                        <Loading />
                                    </View>
                                    ):
                            null}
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
                                    {/* <Text
                                     style={{textAlign: 'center', padding: 20, fontSize: 20,}}> whatsapp 
                                    </Text> */}
                                    <SocialIcon
                                    type="whatsapp"
                                    onPress={() => {
                                        toggleBottomNavigationViewShare();
                                        Linking.openURL('whatsapp://send?text=' + tokenId);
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
        backgroundColor: "white",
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
        height: Platform.OS === 'ios' ? '86%' : '90%',
        backgroundColor: 'white'
    },
    bottombutton: {
        height: Platform.OS === 'ios' ? '10%' : '5%',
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
        height: '45%',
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
        marginVertical: 2,
        width: '100%',
        paddingHorizontal: 10,
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    commercialNumberInformation: {
        marginVertical: 2,
        width: '100%',
        paddingHorizontal: 10,
        paddingVertical: 0,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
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
    linkLoading: {
        height: 60
    },
    containers: {
        flex: 1,
        paddingTop: 0,
        marginTop: 10,
        backgroundColor: 'white'
      },
      subtitle: {
        color: "#757272",
        fontSize: 15,
        fontWeight: "400",
        lineHeight: 17,
        marginLeft: 10
      },
      title: {
        fontSize: 20,
        fontWeight: "400",
        lineHeight: 20
      },
      itemContainer: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginHorizontal: 5,
        paddingLeft: 10
      },
      itemRender: {
        height: 70,
        justifyContent: "center",
        alignItems: 'flex-start',
        flexDirection: 'column',
        flex: 1,
      },
      ChevronIcon: {
        justifyContent: 'center',
        alignItems: 'center',
        margin: 10,
        padding: 5,
        borderWidth: 1,
        borderRadius: 10,
        borderColor: 'gray'
      }
})
