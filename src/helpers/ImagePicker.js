import { Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { storage, ref, uploadBytes, getDownloadURL } from '../config/firebase'

var image = null

export async function imagePicker(path, successMsg) {
    // No permissions request is necessary for launching the image library
    let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.All,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
    });

    console.log(result);
    const source = { uri: result.uri }
    image = source
    const response = await fetch(image.uri)
    const blob = await response.blob()
    const filename = image.uri.substring(image.uri.lastIndexOf('/') + 1)
    const storageRef = ref(storage, path+filename);

    uploadBytes(storageRef, blob).then((snapshot) => {
        Alert.alert(successMsg)
      }).catch((e)=>{Alert.alert(e)})
    image = null
    return !result.cancelled ? result.uri : null;
}