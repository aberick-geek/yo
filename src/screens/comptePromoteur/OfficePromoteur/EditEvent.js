import React, { useState, useEffect } from 'react'
import { View, Text, StyleSheet, ScrollView, Platform, TouchableOpacity, FlatList, Dimensions } from "react-native"
import Background from '../../../components/Background'
import Header from '../../../components/Header'
import TextInput from "../../../components/TextInput"
import Button from "../../../components/Button"
import DateTimePickerModal from "react-native-modal-datetime-picker"
import Ionicons from 'react-native-vector-icons/FontAwesome5'
import { imagePicker } from '../../../helpers/ImagePicker'
import { Image } from 'react-native-elements';
import Animated, {interpolate , useSharedValue, Extrapolate, useAnimatedStyle} from 'react-native-reanimated'
import { validatorInput } from '../../../helpers/validatorInputEmpty'
import { insertSubDoc, selectSubDoc, updateSubDoc } from '../../../helpers/request'
import { db } from '../../../config/firebase'
import Loading from '../../../components/loading'

const AnimatedFlatList = Animated.createAnimatedComponent(FlatList)
const SRC_WIDTH = Dimensions.get('window').width
const CARD_LENGTH = Platform.OS === 'ios' ? SRC_WIDTH*0.75 : SRC_WIDTH*0.8
const SPACING = SRC_WIDTH*0.01
const SIDECARD_LENGTH = Platform.OS === 'ios' ? (SRC_WIDTH*0.07)/2 : (SRC_WIDTH*0.09)/2

function Item({index, scrollx, lastIndex}){

    const size = useSharedValue(0.8)

    const inputRange = [
        (index-1)*CARD_LENGTH,
        index*CARD_LENGTH,
        (index+1)*CARD_LENGTH
    ]

    size.value = interpolate(
        scrollx,
        inputRange,
        [0.75, 1, 0.75],
        Extrapolate.CLAMP,
    )

        const cardStyle = useAnimatedStyle(()=>{
            return{
                transform: [{scaleY: size.value}],
            }
        })
    
    return(
        <Animated.View style={[styles.Item, cardStyle, {
            marginLeft: index== 0 ? SIDECARD_LENGTH : SPACING,
            marginRight: index== lastIndex? SIDECARD_LENGTH : SPACING,
        }]}>
            <Image 
                transition={true}
                source={require('../../../assets/téléchargement.jpeg')}
                style={styles.ItemImage}
            />
            <TouchableOpacity onPress={()=>console.log('photo suprimer')}>
                <Ionicons style={styles.deletePicture} name='times' color={'black'} size={22}/>
            </TouchableOpacity>
        </Animated.View>
    )
}

export default function EditEvent({route, navigation}) {
    const [loading, setLoading] = useState(true)
    const ability = route.params.Ability
    const IdEvenement = route.params.IdEvenement
    const IdPromoteur = route.params.IdPromoteur
    const [name, setName] = useState({ value: '', error: '' })
    const [nameEvent, setNameEvent] = useState({ value: '', error: '' })
    const [where, setWhere] = useState({ value: '', error: '' })
    const [dateDebut, setDateDebut] = useState(new Date());
    const [dateFin, setDateFin] = useState(new Date());
    const [dateDebutString, setDateDebutString] = useState({ value: '', error: '' });
    const [dateFinString, setDateFinString] = useState({ value: '', error: '' });
    const [description, setDescription] = useState({ value: '', error: '' });
    const [isDatePickerVisibleDebut, setDatePickerVisibilityDebut] = useState(false)
    const [isDatePickerVisibleFin, setDatePickerVisibilityFin] = useState(false)
    const [scrollx, setScrollx]=useState(0)
    useEffect(()=> {
        if(ability){
        selectSubDoc(db,'Promoteurs', "l'évènement a bien été chargé",IdPromoteur,'evenement',IdEvenement).then(
            (result)=>{
                setNameEvent({value: result.NomEvenement, error:''})
                setName({value: result.NomPromoteur, error:''})
                setWhere({value: result.Lieu, error:''})
                setDescription({value: result.Description, error:''})
                setDateDebutString({value: result.dateDebut, error:''})
                setDateFinString({value: result.dateFin, error:''})
                setLoading(false)
                return result
            }
        ).catch((error)=>{console.log(error)})
        }else{
            setLoading(false)
        }
    },[])

    const DATA = [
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
        id: 'bd7acpee-c1b1-46c2-aed5-3ad53abb28ba',
        title: 'Festival des couloirs',
        subtitle: "Créé il y'a 2 minutes",
        },
        {
        id: '3acp8afc-c6b05-48d3-a4f8-fbd91aa97f63',
        title: 'Festival Fomaric',
        subtitle: "Créé il y'a 2 minutes",
        },
        {
        id: 'bd7acbea-c1f1-46c2-aed5-3ad53abb28ba',
        title: 'Festival des couloirs',
        subtitle: "Créé il y'a 2 minutes",
        },
        {
        id: '3ac68afc-c6f5-48d3-a4f8-fbd91aa97f63',
        title: 'Festival Fomaric',
        subtitle: "Créé il y'a 2 minutes",
        },
    ]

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
        setDateFinString({ value: date.toUTCString(), error: '' })
        hideDatePickerFin()
    }
    const handleConfirmDebut = (date) => {
        setDateDebut(date)
        setDateDebutString({ value: date.toUTCString(), error: '' })
        hideDatePickerDebut();
    }
    const handlePushEvent =() => {
        const nameError = validatorInput(name.value,'le nom du promoteur ne peut etre vide')
        const whereError = validatorInput(where.value, 'vous devez indiquer un lieu')
        const DescriptionError = validatorInput(where.value, 'ce champ ne peut étre vide')
        const dateDebutError = validatorInput(dateDebutString.value, 'vous devez indiquer une date de debut')
        const dateFinError = validatorInput(dateFinString.value, 'vous devez indiquer une date de debut')
        const nameEventError = validatorInput(nameEvent.value, "Le nom de l'évènement ne peut etre vide" )
        if (nameError || whereError || DescriptionError || dateDebutError || dateFinError || nameEventError) {
          setName({ ...name, error: nameError })
          setWhere({ ...where, error: whereError })
          setDescription({ ...description, error: DescriptionError })
          setDateDebutString({ ...dateDebut, error: dateDebutError })
          setDateFinString({ ...dateFin, error: dateFinError })
          setNameEvent({ ...nameEvent, error: nameEventError })
          return
        }else{
            if(!ability){
                insertSubDoc(db,'Promoteurs', {
                    Date_Creation: new Date().toUTCString(),
                    NomEvenement: nameEvent.value,
                    NomPromoteur: name.value,
                    Lieu: where.value,
                    dateDebut: dateDebutString.value,
                    dateFin: dateFinString.value,
                    Description: description.value
                },"l'évènement a bien été enregistré",IdPromoteur,'evenement')
                navigation.goBack()
            }else{
                updateSubDoc(db,'Promoteurs', {
                    Date_Creation: new Date().toUTCString(),
                    NomEvenement: nameEvent.value,
                    NomPromoteur: name.value,
                    Lieu: where.value,
                    dateDebut: dateDebutString.value,
                    dateFin: dateFinString.value,
                    Description: description.value
                },"les modifications apportées ont été enregistré",IdPromoteur,'evenement',IdEvenement)
            }
        }
    }

    return (
        <Background>
            {!loading ?
            <ScrollView
            showsVerticalScrollIndicator={false}
            style={styles.Scrollcontainer}>
                <View style={styles.container}>
                    <Header>Informations générales</Header>
                    <TextInput
                        returnKeyType="next"
                        label="Nom de l'évènement"
                        style={styles.inputText}
                        value={nameEvent.value}
                        onChangeText={(text) => setNameEvent({ value: text, error: '' })}
                        error={!!nameEvent.error}
                        errorText={nameEvent.error}
                    />
                    <TextInput
                        label="Entrez le Lieu"
                        style={styles.inputText}
                        value={where.value}
                        onChangeText={(text) => setWhere({ value: text, error: '' })}
                        error={!!where.error}
                        errorText={where.error}
                    />
                    <TextInput
                        label="Nom du promoteur"
                        style={styles.inputText}
                        value={name.value}
                        onChangeText={(text) => setName({ value: text, error: '' })}
                        error={!!name.error}
                        errorText={name.error}
                    />
                    <View style={styles.date}>
                        <TextInput
                            label="date debut"
                            value={dateDebutString.value}
                            showSoftInputOnFocus={false}
                            onPressIn={() => {
                                showDatePickerDebut()
                            }}
                            error={!!dateDebutString.error}
                            errorText={dateDebutString.error}
                        />
                        <DateTimePickerModal
                            isVisible={isDatePickerVisibleDebut}
                            mode="datetime"
                            locale="fr_FR"
                            minimumDate={new Date()}
                            maximumDate={dateFinString.value ? dateFin : undefined}
                            onConfirm={handleConfirmDebut}
                            onCancel={hideDatePickerDebut}
                        />
                    </View>
                    <View style={styles.date}>
                        <TextInput
                            label="date fin"
                            value={dateFinString.value}
                            showSoftInputOnFocus={false}
                            onPressIn={() => {
                                showDatePickerFin()
                            }}
                            error={!!dateFinString.error}
                            errorText={dateFinString.error}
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
                    value={description.value}
                    style={styles.inputText}
                    onChangeText={(text) => setDescription({ value: text, error: '' })}
                    error={!!description.error}
                    errorText={description.error}
                />
                <View style={styles.galerie}> 
                    <View style={styles.galerieLabel}>
                        <View style={styles.textLabel}>
                            <Text style={styles.textGalerie}>Galerie</Text>
                        </View>
                        <View style={styles.pickerPicture}>
                            <Button style={styles.pickerPictureButton} mode="outlined" onPress={() => { imagePicker('Images_evenement/', "l'image selectionnée a été ajouter") }}>+ Ajouter une Image</Button>
                        </View>
                    </View>
                    {DATA.length==0? null :
                    <Animated.View style={styles.carouselSlide}>
                        <AnimatedFlatList 
                            scrollEventThrottle={16}
                            showsHorizontalScrollIndicator={false}
                            decelerationRate={0.8}
                            disableIntervalMomentum={true}
                            disableScrollViewPanResponder={true}
                            snapToAlignment={'center'}
                            horizontal={true}
                            data={DATA}
                            renderItem={({item, index})=>{
                                return(
                                    <Item index={index} scrollx={scrollx} lastIndex={DATA.length-1}/>
                                )
                            }}
                            keyExtractor={(item)=>item.id}
                            onScroll={(event)=> {
                                setScrollx(event.nativeEvent.contentOffset.x)
                            }}
                        />
                    </Animated.View>}
                </View>
                <View style={styles.pushButton}>
                    <Button mode="contained" onPress={() => { handlePushEvent() }}>
                        Publier
                    </Button>
                </View>
            </ScrollView>:
            <Loading />
            }
        </Background>
    )
}
const styles = StyleSheet.create({
    Scrollcontainer: {
        width: '100%',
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
    },
    galerie: {
        flexDirection: 'column',
        flex: 2,
    },
    galerieLabel: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingLeft:10
    },
    pickerPicture: {
        width: '70%',
        alignItems: 'flex-end',
    },
    pickerPictureButton: {
        width: '100%',
    },
    textGalerie: {
        fontSize: 20,
        fontWeight: '600',
        color: 'gray'
    },
    carouselSlide: {
        width: '100%',
        height: 220,
    },
    Item: {
        width: CARD_LENGTH,
        height: 200
    },
    ItemImage: {
        width: '100%',
        height: '100%'
    },
    deletePicture: {
        position: 'absolute',
        bottom: 15,
        right: 15,
        padding: 5,
    }
})