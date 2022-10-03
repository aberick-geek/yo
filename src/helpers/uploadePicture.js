import { storage, ref, uploadBytes } from '../config/firebase'
export async function upload(path, img, successMsg){
    const response = await fetch(img)
    const blob = await response.blob()
    const filename = img.substring(img.lastIndexOf('/') + 1)
    const storageRef = ref(storage, path+filename);        
    uploadBytes(storageRef, blob).then((snapshot) => {
        console.log(successMsg)
    }).catch((e)=>{console.log(e)})
    return storageRef
}