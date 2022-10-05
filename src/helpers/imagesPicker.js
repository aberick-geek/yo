import * as ImagePicker from 'expo-image-picker';

export async function imagesPicker() {
    // No permissions request is necessary for launching the image library
    let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
    }).then((image)=>{
        if(!image.cancelled){
            return image.uri
        }else{
            return null
        }
    })
    return result
}