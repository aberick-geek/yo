
// import { NativeBaseProvider, Header, ProductContainer, StatusBar } from 'native-base';
// import { View } from 'react-native'

// export default function ListEvent() {
//   return (
//     <NativeBaseProvider>
//       <View>
//         <Header />
//         <ProductContainer />
//         <StatusBar />
//       </View>
//     </NativeBaseProvider>
//   );
// }
import React from 'react'
import Background from '../../components/Background'
import Logo from '../../components/Logo'
import Header from '../../components/Header'
import Paragraph from '../../components/Paragraph'
import Button from '../../components/Button'

export default function Dashboard({ navigation }) {
  return (
    <Background>
      <Logo />
      <Header>Let’s start</Header>
      <Paragraph>
        lorsque tu clic sa te ramene sur la page de l'evenement
      </Paragraph>
      <Button
        mode="outlined"
        onPress={() =>
          navigation.reset({
            index: 0,
            routes: [{ name: 'MainEvent' }],
          })
        }
      >
        évènement
      </Button>
    </Background>
  )
}
