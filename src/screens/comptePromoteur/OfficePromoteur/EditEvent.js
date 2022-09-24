import React, { useState,memo } from 'react'
import { View, Text, Image, StyleSheet, ScrollView, Platform, TouchableOpacity, FlatList, Dimensions } from "react-native"
import Background from '../../../components/Background'
import Header from '../../../components/Header'
import TextInput from "../../../components/TextInput"
import Button from "../../../components/Button"
import DateTimePickerModal from "react-native-modal-datetime-picker"
import Ionicons from 'react-native-vector-icons/FontAwesome5'
import { imagePicker } from '../../../helpers/ImagePicker'
import CarouselSlide from '../../../components/CarouselSlide'
import ListObject from '../../../components/ListObject'
import Animated, {interpolate , useSharedValue, Extrapolate, useAnimatedStyle} from 'react-native-reanimated'

const AnimatedFlatList = Animated.createAnimatedComponent(FlatList)
const SRC_WIDTH = Dimensions.get('window').width
const CARD_LENGTH = SRC_WIDTH*0.8
const SPACING = SRC_WIDTH*0.01
const SIDECARD_LENGTH = (SRC_WIDTH*0.18)/2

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
            marginLeft: index== 0? SIDECARD_LENGTH : SPACING,
            marginRight: index== lastIndex? SIDECARD_LENGTH : SPACING,
        }]}>
            <Image 
                source={require('../../../assets/Project.jpg')}
                style={styles.ItemImage}
            />
            <TouchableOpacity onPress={()=>console.log('photo suprimer')}>
                <Ionicons style={styles.deletePicture} name='times' color={'black'} size={22}/>
            </TouchableOpacity>
        </Animated.View>
    )
}

export default function EditEvent() {
    const [name, setName] = useState({ value: '', error: '' })
    const [dateDebut, setDateDebut] = useState(new Date());
    const [dateFin, setDateFin] = useState(new Date());
    const [dateDebutString, setDateDebutString] = useState('');
    const [dateFinString, setDateFinString] = useState('');
    const [description, setDescription] = useState('');
    const [isDatePickerVisibleDebut, setDatePickerVisibilityDebut] = useState(false)
    const [isDatePickerVisibleFin, setDatePickerVisibilityFin] = useState(false)
    const [scrollx, setScrollx]=useState(0)
    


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
          id: '3ac68afc-c605-48d3-a4c8-fbd91aa97f63',
          title: 'Festival Fomaric',
          subtitle: "Créé il y'a 2 minutes",
        },
        {
          id: '3ac68afc-c605-48d3-a4p8-fbd91aa97f63',
          title: 'Festival Fomaric',
          subtitle: "Créé il y'a 2 minutes",
        },
        {
          id: '3ac68afc-c605-48d3-a4o8-fbd91aa97f63',
          title: 'Festival Fomaric',
          subtitle: "Créé il y'a 2 minutes",
        },
        {
          id: '58694a0f-3da1-471f-bd96-145571e29d72',
          title: 'Third Item',
          subtitle: "Créé il y'a 2 minutes",
        },
        {
          id: '58694a0f-3da1-471f-bd96-145571a29d72',
          title: 'Talent Buzz',
          subtitle: "Créé il y'a 2 minutes",
        },
        {
          id: '58694b0f-3da1-471f-bd96-145571a29d72',
          title: 'Festival Des Grillade',
          subtitle: "Créé il y'a 2 minutes",
        },
        {
          id: '58694b2f-3da1-471f-bd96-145571a29d72',
          title: 'The Voice',
          subtitle: "Créé il y'a 7 minutes",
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
        setDateFinString(date.toUTCString())
        hideDatePickerFin()
    }
    const handleConfirmDebut = (date) => {
        setDateDebut(date)
        setDateDebutString(date.toUTCString())
        hideDatePickerDebut();
    }

    return (
        <Background>
            <ScrollView style={styles.Scrollcontainer}>
                <View style={styles.container}>
                    <Header>Informations générales</Header>
                    <TextInput
                        returnKeyType="next"
                        label="Nom de l'évènement"
                        style={styles.inputText}
                        value={name.value}
                        onChangeText={(text) => setName({ value: text, error: '' })}
                        error={!!name.error}
                        errorText={name.error}
                    />
                    <TextInput
                        label="Entrez le Lieu"
                        style={styles.inputText}
                    />
                    <TextInput
                        label="Nom du promoteur"
                        style={styles.inputText}
                    />
                    <View style={styles.date}>
                        <TextInput
                            label="date debut"
                            value={dateDebutString}
                            showSoftInputOnFocus={false}
                            onTouchStart={() => {
                                showDatePickerDebut()
                            }}
                        />
                        <DateTimePickerModal
                            isVisible={isDatePickerVisibleDebut}
                            mode="datetime"
                            locale="fr_FR"
                            minimumDate={new Date()}
                            maximumDate={dateFinString ? dateFin : undefined}
                            onConfirm={handleConfirmDebut}
                            onCancel={hideDatePickerDebut}
                        />
                    </View>
                    <View style={styles.date}>
                        <TextInput
                            label="date fin"
                            value={dateFinString}
                            showSoftInputOnFocus={false}
                            pointerEvents="none"
                            onTouchStart={() => {
                                showDatePickerFin()
                            }}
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
                    value={description}
                    onChangeText={(description) => { setDescription(description) }}
                    style={styles.inputText}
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
                            snapToInterval={CARD_LENGTH + (SPACING*5)}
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
                    <Button mode="contained" onPress={() => { console.log('ok'); }}>
                        Publier
                    </Button>
                </View>
            </ScrollView>
        </Background>
    )
}
const styles = StyleSheet.create({
    Scrollcontainer: {
        width: '100%'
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
        width: '100%'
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
        right: 15
    }
})