import React, { useState, useEffect } from 'react'
import { View, Text, StyleSheet, ScrollView, Platform, TouchableOpacity, FlatList, Dimensions, Alert, SafeAreaView } from "react-native"
import Background from '../../../components/Background'
import Header from '../../../components/Header'
import TextInput from "../../../components/TextInput"
import Button from "../../../components/Button"
import DateTimePickerModal from "react-native-modal-datetime-picker"
import Ionicons from 'react-native-vector-icons/FontAwesome5'
import IoniconsDesign from 'react-native-vector-icons/AntDesign'
import IoniconsArchive from 'react-native-vector-icons/Foundation'
import IoniconsPublish from 'react-native-vector-icons/Entypo'
import IoniconsCreate from 'react-native-vector-icons/MaterialCommunityIcons'
import { imagesPicker } from '../../../helpers/imagesPicker'
import { Image } from 'react-native-elements';
import Animated, {interpolate , useSharedValue, Extrapolate, useAnimatedStyle} from 'react-native-reanimated'
import { validatorInput } from '../../../helpers/validatorInputEmpty'
import { insertSubDoc, selectDoc, selectSubDoc, updateSubDoc } from '../../../helpers/request'
import { db, getDownloadURL } from '../../../config/firebase'
import Loading from '../../../components/loading'
import { generate } from '../../../helpers/generateUniqueId'
import { upload } from '../../../helpers/uploadePicture'
import { useIsFocused } from '@react-navigation/native'
import { compareObject } from '../../../helpers/compareObject'
import { onSnapshot, doc } from 'firebase/firestore'

const AnimatedFlatList = Animated.createAnimatedComponent(FlatList)
const SRC_WIDTH = Dimensions.get('window').width
const CARD_LENGTH = Platform.OS === 'ios' ? SRC_WIDTH*0.75 : SRC_WIDTH*0.8
const SPACING = SRC_WIDTH*0.02
const SIDECARD_LENGTH = Platform.OS === 'ios' ? (SRC_WIDTH*0.07)/2 : (SRC_WIDTH*0.09)/2

export default function EditEvent({route, navigation}) {
    const isFocused = useIsFocused()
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
    const [galerie, setGalerie]=useState([])
    const [historique, setHistorique]=useState([])
    const [imageLoad, setImageLoad]=useState(false)
    const [disabled, setDisabled] = useState(false)
    const [disabledPush, setDisabledPush] = useState(true)
    const [disabledArchive, setDisabledArchive] = useState(true)
    const [disabledDelete, setDisabledDelete] = useState(true)
    const [status, setStatus] = useState('')
    const [statusEvent, setStatusEvent] = useState('')
    const [load, setLoad] = useState(true)
    const [state, setState] = useState({evenement:'',lieu:'',promoteur:'',description:'',debut:'',fin:'',images:[], tarif: []})
    const [tarif, setTarif] = useState([{type: {value:'classique',error:''},prix:{value:'1000',error:''},place:{value:'100',error:''},id: '1f23'},{type: {value:'premium',error:''},prix:{value:'5000',error:''},place:{value:'500',error:''},id: '1a23'}])

    useEffect(()=> {
        onSnapshot(doc(db,'Promoteurs',IdPromoteur), (document) => {
            console.log("something change")
            setLoading(true)
            selectDoc(db,'Promoteurs', IdPromoteur).then((doc)=>{
                setStatus(doc.status)
                if(ability){
                selectSubDoc(db,'Promoteurs', "l'évènement a bien été chargé",IdPromoteur,'evenement',IdEvenement).then(
                    (result)=>{
                        setStatusEvent(result.status)
                        setNameEvent({value: result.NomEvenement, error:''})
                        setName({value: result.NomPromoteur, error:''})
                        setWhere({value: result.Lieu, error:''})
                        setDescription({value: result.Description, error:''})
                        setDateDebutString({value: result.dateDebut, error:''})
                        setDateFinString({value: result.dateFin, error:''})
                        setDateDebut(new Date(result.dateDebut))
                        setDateFin(new Date(result.dateFin))
                        setLoading(false)
                        setImageLoad(true)
                        setGalerie(result.Images)
                        setImageLoad(false)
                        setTarif(result.GrilleTarifaire)
                        setState({evenement:result.NomEvenement,lieu:result.Lieu,promoteur:result.NomPromoteur,description:result.Description,debut:result.dateDebut,fin:result.dateFin,images:result.Images,tarif:result.GrilleTarifaire})
                        switch (doc.status) {
                            case 'validé':
                                if(result.status==='en création'){
                                    setDisabledPush(false)
                                    setDisabledArchive(true)
                                    setDisabledDelete(false)
                                }
                                if(result.status==='archivé'){
                                    setDisabledArchive(true)
                                    setDisabledPush(false)
                                    setDisabledDelete(false)
                                }
                                if(result.status==='publié'){
                                    setDisabledPush(true)
                                    setDisabledArchive(false)
                                    setDisabledDelete(true)
                                }
                                break;
                            case 'en attente de validation':
                                if(result.status==='en création'){
                                    setDisabledPush(true)
                                    setDisabledArchive(false)
                                    setDisabledDelete(false)
                                }
                                if(result.status==='archivé'){
                                    setDisabledArchive(true)
                                    setDisabledPush(true)
                                    setDisabledDelete(false)
                                }
                                break
                            default:
                                console.log('situation inattendu')
                                break;
                        }
                        return result
                    }
                ).catch((error)=>{console.log(error)})
                }else{
                    switch (doc.status) {
                        case 'validé':
                            setDisabledPush(false)
                            setDisabledArchive(true)
                            setDisabledDelete(true)
                            break;
                        case 'en attente de validation':
                            setDisabledArchive(true)
                            setDisabledPush(true)
                            setDisabledDelete(true)
                            break
                        default:
                            setDisabledArchive(true)
                            setDisabledPush(true)
                            setDisabledDelete(true)
                            console.log('situation inattendu')
                            break;
                    }
                    setLoading(false)
                }
            })
        })
    },[load, isFocused])

    const tarifError = (grille) => {
        let result = false
        grille.forEach((element, index) => {
            if(element.type.value === '' || element.prix.value < 100){
                result = true
            }
        });
        return result
    }
    // const errorType = (type) => {
    //     if (!type) return "incorrect"
    //     return ''
    // }
    // const errorPrix = (prix) => {
    //     if (!prix) return "incorrect"
    //     if(prix<100) return 'inferieur a 100 XAF'
    //     return ''
    // }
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
    const addTarif = () => {
        setTarif(tarif => [...tarif, {type: {value:'',error:''},prix:{value:'',error:''},place:{value:'',error:''},id: generate()}])
        console.log(tarif)
    }
    const removeTarif = (id) => {
        if(tarif.length === 1){
            Alert.alert('Attention !!!',"un évènement doit avoir au moins un tarif")
        }else{
            setTarif(tarif.filter(elt => elt.id !== id))
        }
    }
    const addPictureEvent = () => {
        imagesPicker().then((pick)=>{
            if(pick){
                setImageLoad(true)
                upload('Images_evenement/',pick,"l'images a bien été ajuter a la galerie").then((picture)=>{
                    if(picture.type === 'error'){
                        Alert.alert('Erreur !!!', " Un problème du au réseau est survenue veuillez rééssayer")
                    }else{
                        getDownloadURL(picture.ref).then((img)=>{
                            setGalerie(galerie => [...galerie, {id: generate(), image: img}]);
                            setImageLoad(false)
                        }).catch(e=>console.log(e))
                    }
                }).catch(e=>console.log(e))
            }else{
                console.log('aucune photo prise')
            }
        })
    }
    const removePicture = (picture) => {
        setGalerie(galerie.filter(image => image !== picture))
    }
    const handlePushEvent = () => {
        if(disabledPush){
            if(status !== 'validé'){
                Alert.alert('Attention !!!',"Il vous est impossible de publier un évènement car votre compte est " + status)
            }else {
                Alert.alert('Attention !!!',"Vous ne pouvez pas publier un évènement qui a déja été publié")
            }
        }else{
            const nameError = validatorInput(name.value,'le nom du promoteur ne peut etre vide')
            const whereError = validatorInput(where.value, 'vous devez indiquer un lieu')
            const DescriptionError = validatorInput(description.value, 'ce champ ne peut étre vide', 200)
            const dateDebutError = validatorInput(dateDebutString.value, 'vous devez indiquer une date de debut')
            const dateFinError = validatorInput(dateFinString.value, 'vous devez indiquer une date de debut')
            const nameEventError = validatorInput(nameEvent.value, "Le nom de l'évènement ne peut etre vide" )
            if (nameError || whereError || DescriptionError || dateDebutError || dateFinError || nameEventError || tarifError(tarif)) {
                setName({ ...name, error: nameError })
                setWhere({ ...where, error: whereError })
                setDescription({ ...description, error: DescriptionError })
                setDateDebutString({ ...dateDebutString, error: dateDebutError })
                setDateFinString({ ...dateFinString, error: dateFinError })
                setNameEvent({ ...nameEvent, error: nameEventError })
                if(tarifError(tarif)){
                    Alert.alert("Attention !!!","vous n'avez pas bien rempli la grille, les champs type et prix sont obligatoires et le prix est une valeur superieur a 100")
                }
              return
            }else{
                if(!ability){
                    const stats = []
                    tarif.forEach((elt, index)=>{
                        stats.push({type: elt.type.value, total: 0, nbreTicket: 0})
                    })
                    insertSubDoc(db,'Promoteurs', {
                        Date_Publication: new Date().toUTCString(),
                        NomEvenement: nameEvent.value,
                        NomPromoteur: name.value,
                        Lieu: where.value,
                        dateDebut: dateDebutString.value,
                        dateFin: dateFinString.value,
                        Description: description.value,
                        Images: galerie,
                        status: 'publié',
                        GrilleTarifaire: tarif,
                        statistiques: stats
                    },"l'évènement a bien été publié",IdPromoteur,'evenement')
                    navigation.goBack()
                }else{
                    Alert.alert("Attention !!!",`Aprés la publication de l'évènement certaines données ne seront pas modifiable souhaitez vous vraiment éffectuer cette operation ?`,[
                        {
                            text: "annuler",
                            style: 'cancel'
                        },
                        {
                            text: "oui", onPress: ()=>{
                                updateSubDoc(db,'Promoteurs',{status: 'publié', Date_Publication: new Date().toUTCString()},"Operation éffectué",IdPromoteur,'evenement',IdEvenement)
                                .then(()=>{
                                    console.log('mise a jour éffectué')
                                    navigation.navigate('Statistiques')
                                    setLoad(!load)
                                }).catch((e)=>{
                                    Alert.alert('Erreur',e)
                                    setLoad(!load)
                                })
                            }
                        }
                    ])
                }
            }
        }
    }
    const handleCreateEvent = () => {
        if(disabled){
            Alert.alert('Attention !!!',"Ils vous est impossible de créé un évènement votre compte rencontre des érreurs inattendus ")
        }else{
            const nameError = validatorInput(name.value,'le nom du promoteur ne peut etre vide')
            const whereError = validatorInput(where.value, 'vous devez indiquer un lieu')
            const DescriptionError = validatorInput(description.value, 'ce champ ne peut étre vide', 200)
            const dateDebutError = validatorInput(dateDebutString.value, 'vous devez indiquer une date de debut')
            const dateFinError = validatorInput(dateFinString.value, 'vous devez indiquer une date de debut')
            const nameEventError = validatorInput(nameEvent.value, "Le nom de l'évènement ne peut etre vide" )
            if (nameError || whereError || DescriptionError || dateDebutError || dateFinError || nameEventError || tarifError(tarif)) {
                setName({ ...name, error: nameError })
                setWhere({ ...where, error: whereError })
                setDescription({ ...description, error: DescriptionError })
                setDateDebutString({ ...dateDebutString, error: dateDebutError })
                setDateFinString({ ...dateFinString, error: dateFinError })
                setNameEvent({ ...nameEvent, error: nameEventError })
                if(tarifError(tarif)){
                    Alert.alert("Attention !!!","vous n'avez pas bien rempli la grille, les champs type et prix sont obligatoires et le prix est une valeur superieur a 100")
                }
                return
            }else{
                if(!ability){
                    const stats = []
                    tarif.forEach((elt, index)=>{
                        stats.push({type: elt.type, total: 0, nbreTicket: 0})
                    })
                    insertSubDoc(db,'Promoteurs', {
                        Date_Creation: new Date().toUTCString(),
                        NomEvenement: nameEvent.value,
                        NomPromoteur: name.value,
                        Lieu: where.value,
                        dateDebut: dateDebutString.value,
                        dateFin: dateFinString.value,
                        Description: description.value,
                        Images: galerie,
                        status: 'en création',
                        GrilleTarifaire: tarif,
                        statistiques: stats
                    },"l'évènement a bien été enregistré",IdPromoteur,'evenement')
                    navigation.goBack()
                }else{
                    let enregistrement = { evenement: nameEvent.value,lieu:where.value,promoteur:name.value,description:description.value,debut:dateDebutString.value,fin:dateFinString.value,images: galerie,tarif: tarif }
                    let modif = compareObject(state,enregistrement)
                    console.log(enregistrement ,compareObject(state,enregistrement))
                    if(modif.length === 0 ){
                        Alert.alert('Alert', "Aucune modification n'a été apportée")
                    }else{
                        setHistorique(historique => [...historique, {date: new Date().toUTCString(), modification: compareObject(state,enregistrement)}]);
                        if(statusEvent==='en création'){
                            Message = "Vous tenté de modifié les données " + modif + " Toutes ces modifications apportées seront enregistrées. confirmé-vous cette operation ?"
                        }else{
                            Message= "Vous tenté de modifié les données " + modif + " Toutes modifications apportées seront enregistrées et notifié aux visiteurs de l'évènement"
                        }
                        Alert.alert("Attention !!!",Message,[
                            {
                                text: "annuler",
                                style: 'cancel'
                            },
                            {
                                text: "oui", onPress: ()=>{
                                    updateSubDoc(db,'Promoteurs', {
                                        Historique: historique,
                                        NomEvenement: nameEvent.value,
                                        NomPromoteur: name.value,
                                        Lieu: where.value,
                                        dateDebut: dateDebutString.value,
                                        dateFin: dateFinString.value,
                                        Description: description.value,
                                        Images: galerie,
                                        GrilleTarifaire: tarif,
                                    },"les modifications apportées ont été enregistré",IdPromoteur,'evenement',IdEvenement).then(()=>setLoad(!load))
                                }
                            }
                        ])
                    }
                    let Message = ''
                    
                }
            }
        }
    }
    const handleArchiveEvent = () => {
        if(disabledArchive){
            if(!ability){
                Alert.alert("Attention !!!","vous ne pouvez pas archivé un évènement qui n'est pas créé")
            }else{
                Alert.alert("Attention !!!",'vous ne pouvez pas archivé cet un évènement')
            }
        }else{
            if((statusEvent !== 'archivé') || (statusEvent !== 'supprimé')){
                let Message = ''
                if(statusEvent === 'en création'){
                    Message = "Vous tenté d'archivé cette évènement voulez vraiment exécuter cette action ?"
                }else{
                    Message = "Vous tenté d'archivé un évènement qui as été publier cette action stoppera tout activité de l'évènement a travers l'application"
                }
                Alert.alert('Attention !!!',Message,[
                    {
                        text: 'annuler',
                        style: 'cancel'
                    },
                    {
                        text: 'confirmé', onPress:()=>{
                            updateSubDoc(db,'Promoteurs',{status: 'archivé', Date_Archivage: new Date().toUTCString()},"Operation éffectué",IdPromoteur,'evenement',IdEvenement).then(()=>{
                                setLoad(!load)
                                console.log('mise a jour éffectué')
                            }).catch((e)=>{
                                Alert.alert('Erreur',e)
                            })
                        }
                    }
                ])
            }
        }
    }
    const handleDeleteEvent = () => {
        if(disabledDelete){
            Alert.alert("Attention !!!", "Ils vous est impossible d'éffectuer cette action")
        }else{
            Alert.alert("Attention !!!", "l'action que vous tentez d'éffectuer est irreversible souhaitez vous réelement achevé cette opération ?",[
                {
                    text: "annulé",
                    style: "cancel"
                },
                {
                    text: 'oui', onPress: ()=>{
                        updateSubDoc(db,'Promoteurs',{status: 'supprimé',Date_Suppresion: new Date().toUTCString()},'Suppresion éffectué avec success',IdPromoteur,'evenement',IdEvenement).then(()=>{
                            console.log("la suppresion c'est bien passé")
                            navigation.navigate('ListeEvent')
                        }).catch((e)=>Alert.alert(e))
                    }
                }
            ])
        }
    }

    return (
        <View style={{paddingHorizontal: 5, backgroundColor: 'white'}}>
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
                        editable={ statusEvent==='publié' ? false: true}
                        onChangeText={(text) => setNameEvent({ value: text, error: '' })}
                        error={!!nameEvent.error}
                        errorText={nameEvent.error}
                    />
                    <TextInput
                        label="Entrez le Lieu"
                        style={styles.inputText}
                        value={where.value}
                        editable={ statusEvent==='publié' ? false: true}
                        onChangeText={(text) => setWhere({ value: text, error: '' })}
                        error={!!where.error}
                        errorText={where.error}
                    />
                    <TextInput
                        label="Nom du promoteur"
                        style={styles.inputText}
                        value={name.value}
                        editable={ statusEvent==='publié' ? false: true}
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
                    editable={ statusEvent==='publié' ? false: true}
                    onChangeText={(text) => setDescription({ value: text, error: '' })}
                    error={!!description.error}
                    errorText={description.error}
                    description={`${description.value.length}/1000`}
                    maxLength={1000}
                />
                <View style={styles.tarif}>
                    <View style={styles.tarifLabel}>
                            <Text style={styles.tarifTitle}>Les Tarifs</Text>
                            <View style={styles.tarifButton} >
                                <TouchableOpacity onPress={()=>{addTarif()}}>
                                    <IoniconsDesign name='plus' size={22} color={'#00A6DB'}/>
                                </TouchableOpacity>
                            </View>
                    </View>
                    <SafeAreaView>
                        <FlatList
                            data={tarif}
                            renderItem={({item, index})=>{
                                return(
                                    <View style={styles.tarifBody}>
                                        <View style={styles.tarifInput}>
                                            <TextInput
                                                label="type"
                                                value={item.type.value}
                                                onChangeText={(text)=>setTarif(
                                                    tarif.map(elt => elt.id === item.id ? {...elt,type: {value: text, error: ''}}: elt)
                                                )}
                                                error={!!item.type.error}
                                                errorText={item.type.error}
                                            />
                                        </View>
                                        <View style={styles.tarifInput}>
                                            <TextInput
                                                label="prix en XAF"
                                                keyboardType="numeric"
                                                value={item.prix.value}
                                                onChangeText={(text)=>setTarif(
                                                    tarif.map(elt => elt.id === item.id ? {...elt,prix: {value: text, error: ''}}: elt)
                                                )}
                                                error={!!item.prix.error}
                                                errorText={item.prix.error}
                                            />
                                        </View>
                                        <View style={styles.tarifInput}>
                                            <TextInput
                                                label="places disponibles"
                                                keyboardType="numeric"
                                                onChangeText={(text)=>setTarif(
                                                    tarif.map(elt => elt.id === item.id ? {...elt,place: {value: text, error: ''}}: elt)
                                                )}
                                                value={item.place.value}
                                                error={!!item.place.error}
                                                errorText={item.place.error}
                                            />
                                        </View>
                                        <TouchableOpacity onPress={()=>{removeTarif(item.id)}}>
                                            <View>
                                                <IoniconsDesign name={'close'} color={'gray'} size={22} />
                                            </View>
                                        </TouchableOpacity>
                                    </View>
                                )}
                            }
                            keyExtractor={(item)=>item.id}
                        />
                    </SafeAreaView>
                </View>
                <View style={styles.galerie}> 
                    <View style={styles.galerieLabel}>
                        <View style={styles.textLabel}>
                            <Text style={styles.textGalerie}>Galerie</Text>
                        </View>
                        <View style={styles.pickerPicture}>
                            <Button style={styles.pickerPictureButton} mode="outlined" onPress={() => { addPictureEvent() }}>+ Ajouter une Image</Button>
                        </View>
                    </View>
                    <View>
                        <View>
                            {galerie.length==0? null :
                            <Animated.View style={styles.carouselSlide}>
                                <AnimatedFlatList 
                                    scrollEventThrottle={16}
                                    showsHorizontalScrollIndicator={false}
                                    decelerationRate={0.8}
                                    disableIntervalMomentum={true}
                                    disableScrollViewPanResponder={true}
                                    snapToAlignmennt={'center'}
                                    horizontal={true}
                                    data={galerie}
                                    renderItem={({item, index})=>{
                                        return(
                                            <Animated.View style={[styles.Item, {
                                                marginLeft: index== 0 ? SIDECARD_LENGTH : SPACING,
                                            }]}>
                                                {
                                                imageLoad ? 
                                                    (<View style={styles.imageLoading}>
                                                        <Loading />
                                                    </View>):
                                                    <View>
                                                        <Image 
                                                            transition={true}
                                                            source={{uri: item.image}}
                                                            style={styles.ItemImage}
                                                        />
                                                        <TouchableOpacity onPress={()=>removePicture(item)}>
                                                            <View style={styles.deletePicture}>
                                                                <IoniconsDesign name='close' color={'black'} size={22}/>
                                                            </View>
                                                        </TouchableOpacity>
                                                    </View>
                                                }
                                            </Animated.View>
                                        )
                                    }}
                                    keyExtractor={(item)=>item.id}
                                    onScroll={(event)=> {
                                        setScrollx(event.nativeEvent.contentOffset.x)
                                    }}
                                />
                            </Animated.View>}
                        </View>
                    </View>
                </View>
                <View style={styles.pushButton}>
                    <View>
                        <Button style={{opacity: disabled ? 0.3 : 1}} onPress={() => { handleCreateEvent() }}>
                            <IoniconsCreate name={'content-save-cog'} color={'#414757'} size={30} />
                        </Button>
                    </View>
                    <View>
                        <Button style={{opacity: disabledPush ? 0.3 : 1}} onPress={() => { handlePushEvent() }}>
                            <IoniconsPublish name={'publish'} color={'#00A6DB'} size={30} />
                        </Button>
                    </View>
                    <View>
                        <Button style={{opacity: disabledArchive ? 0.3 : 1}} onPress={() => { handleArchiveEvent() }}>
                            <IoniconsArchive name={'archive'} color={'#F1C40F'} size={30} />
                        </Button>
                    </View>
                    <View>
                        <Button style={{opacity: disabledDelete ? 0.3 : 1}} onPress={() => { handleDeleteEvent() }}>
                            <Ionicons name={'trash-alt'} color={'#f13a59'} size={28} />
                        </Button>
                    </View>
                </View>
            </ScrollView>:
            <Loading />
            }
        </View>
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
        justifyContent: 'space-around',
        alignItems: 'center',
        flexDirection: 'row',
        flex: 4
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
        backgroundColor: 'white',
        borderRadius: 7
    },
    imageLoading: {
        height: 200
    },
    tarif: {
        width: '100%',
        marginVertical: 10
    },
    tarifTitle: {
        fontSize: 20,
        fontWeight: '600',
        color: 'gray'
    },
    tarifBody: {
        width: '100%',
        flex: 4,
        flexDirection: 'row',
        justifyContent: "space-around",
        alignItems: 'center'
    },
    tarifInput: {
        width: '27%'
    },
    tarifLabel: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        marginHorizontal: 10,
    },
    tarifButton: {
        width: "10%",
        paddingVertical: 5,
        marginHorizontal: 10
    }
})