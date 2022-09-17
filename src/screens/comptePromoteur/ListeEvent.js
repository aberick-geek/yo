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
} from 'react-native'
import ListEmpty from '../../components/ListEmpty'
import ListObject from '../../components/ListObject'

export default function ListeEvent({navigation}) {
  const [data, setData] = useState([])
  const set = () => {
    setData([
      {
        id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
        title: 'Festival des couloirs',
        subtitle: "créé il y'a 2 minutes",
      },
      {
        id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
        title: 'Festival Fomaric',
        subtitle: "créé il y'a 2 minutes",
      },
      {
        id: '3ac68afc-c605-48d3-a4c8-fbd91aa97f63',
        title: 'Festival Fomaric',
        subtitle: "créé il y'a 2 minutes",
      },
      {
        id: '3ac68afc-c605-48d3-a4p8-fbd91aa97f63',
        title: 'Festival Fomaric',
        subtitle: "créé il y'a 2 minutes",
      },
      {
        id: '3ac68afc-c605-48d3-a4o8-fbd91aa97f63',
        title: 'Festival Fomaric',
        subtitle: "créé il y'a 2 minutes",
      },
      {
        id: '58694a0f-3da1-471f-bd96-145571e29d72',
        title: 'Third Item',
        subtitle: "créé il y'a 2 minutes",
      },
      {
        id: '58694a0f-3da1-471f-bd96-145571a29d72',
        title: 'Talent Buzz',
        subtitle: "créé il y'a 2 minutes",
      },
      {
        id: '58694b0f-3da1-471f-bd96-145571a29d72',
        title: 'Festival Des Grillade',
        subtitle: "créé il y'a 2 minutes",
      },
      {
        id: '58694b2f-3da1-471f-bd96-145571a29d72',
        title: 'The Voice',
        subtitle: "créé il y'a 7 minutes",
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
  // useEffect(()=>{setDataFilter(data)})
  const navigateur = useNavigation()
  navigateur.setOptions({
    headerTitle: 'évènements',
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
    <View style={styles.ScrollView}>
      {dataFilter.length == 0 ? (
        <ListEmpty
          subject="évènement"
          addSubject
          setAddSubject={() => {
            set()
          }}
        />
      ) : (
        <View style={styles.render}>
          <View style={styles.renderList}>
            <ScrollView>
              <ListObject Data={dataFilter} navigator={navigation}/>
            </ScrollView>
          </View>
          <View style={styles.bottombutton}>
            <TouchableOpacity
              onPress={() => {
                console.log('ok')
              }}
            >
              <Text style={styles.Add_event}>+ Ajouter un évènement</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  ScrollView: {
    backgroundColor: 'white',
    height: '100%',
  },
  render: {
    height: '100%',
  },
  renderList: {
    height: '90%',
  },
  bottombutton: {
    position: 'relative',
    backgroundColor: 'white',
    paddingBottom: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },

  Add_event: {
    height: 25,
    marginBottom: 10,
    color: '#00A6DB',
    marginTop: Platform.OS === 'android' ? 20 : 300,
    fontSize: Platform.OS === 'android' ? 15 : 20,
  },
  searchBox: {
    width: 170,
    paddingLeft: 10,
    backgroundColor: '#DADADA',
    marginRight: 10,
    borderRadius: 15,
  },
  search: {
    width: 150,
  },
})
