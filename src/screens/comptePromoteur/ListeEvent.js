import { useNavigation } from '@react-navigation/native'
import React, { useEffect, useState } from 'react'
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Platform,
  KeyboardAvoidingView
} from 'react-native'
import ListEmpty from '../../components/ListEmpty'
import ListObject from '../../components/ListObject'
import Bottombutton from '../../components/Bottombutton'
import Background from '../../components/Background'
import Header from '../../components/Header'

export default function ListeEvent({ navigation }) {
  const [data, setData] = useState([])
  const set = () => {
    setData([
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
    ])
    console.log(dataFilter)
  }
  const [dataFilter, setDataFilter] = useState(data)
  const search = (text) => {
    setDataFilter(
      data.filter((i) => i.title.toLowerCase().includes(text.toLowerCase()))
    )
  }
  useEffect(() => { setDataFilter(data) }, [data])
  const navigateur = useNavigation()
  navigateur.setOptions({
    headerLeft: () => (
      <View style={styles.leftTitle}>
        <Header>évènements</Header>
      </View>
    ),
    headerStyle: {
      height: Platform.OS === 'ios' ? 110 : 85,
    },
    headerTitle: '',
    headerRight: () => (
      <View style={styles.searchBox}>
        <TextInput
          style={styles.search}
          onChangeText={(text) => {
            search(text)
          }}
          placeholder="recherché..."
        />
      </View>
    ),
  })

  return (
    <KeyboardAvoidingView>
      <View style={styles.ScrollView}>
        <View style={styles.render}>
          <View style={styles.renderList}>
            <ScrollView>
              {dataFilter.length == 0 ? (
                <ListEmpty subject="évènement" addSubject
                  setAddSubject={() => {
                    set()
                  }}
                />
              ) : (<ListObject Data={dataFilter} navigator={navigation} />)}
            </ScrollView>
          </View>
        </View>
        <View style={styles.bottomView}>
          <Bottombutton style={styles.bottombutton} subject={'évènement'} onPress={() => set()} />
        </View>
      </View>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  ScrollView: {
    backgroundColor: 'white',
    height: '100%',
  },
  render: {
    height: Platform.OS === 'ios' ? '85%' : '90%',
  },
  renderList: {
    height: '100%',
  },
  bottombutton: {
    height: Platform.OS === 'ios' ? '5%' : '5%',
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 100 : 0,
    backgroundColor: 'white',
    paddingBottom: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomView: {
    justifyContent: 'center',
    padding: Platform.OS === 'android' ? 20 : 0
  },
  searchBox: {
    width: Platform.OS === 'ios' ? 210 : 170,
    paddingLeft: 10,
    backgroundColor: '#DADADA',
    marginRight: 10,
    borderRadius: 15
  },
  search: {
    width: 170,
    height: Platform.OS === 'ios' ? 30 : 35,
  },
  leftTitle: {
    marginHorizontal: Platform.OS === 'ios' ? 20 : 20,
  }
})
