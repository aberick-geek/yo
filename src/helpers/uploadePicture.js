import { storage, ref, uploadBytes } from '../config/firebase'
export async function upload(path, img, successMsg){
    const response = await fetch(img)
    const blob = await response.blob()
    const filename = img.substring(img.lastIndexOf('/') + 1)
    const storageRef = ref(storage, path+filename);        
    const result = await uploadBytes(storageRef, blob).then((snapshot) => {
        return {type: 'image', contain : snapshot}
    }).catch((e)=>{return {type: 'error', contain :e}})
    if(result.type == 'error'){
        return {type: 'error', ref : result.contain}
    }else{
        return {type: 'image', ref : storageRef}
    }
}