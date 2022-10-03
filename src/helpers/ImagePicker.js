import * as ImagePicker from 'expo-image-picker';
import { storage, ref, uploadBytes, getDownloadURL } from '../config/firebase'

export async function imagePicker(path, successMsg) {
    // No permissions request is necessary for launching the image library
    let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
    }).then(async (image)=>{
        if(!image.cancelled){
            const source = { uri: image.uri }
            const img = source
            const response = await fetch(img.uri)
            const blob = await response.blob()
            const filename = img.uri.substring(img.uri.lastIndexOf('/') + 1)
            const storageRef = ref(storage, path+filename); 
            uploadBytes(storageRef, blob).then((snapshot) => {
                console.log(successMsg)
            }).catch((e)=>{console.log(e)})
            return storageRef
        }else{
            console.log(' aucune photo selectionné ')
        }
    })
    return result
}