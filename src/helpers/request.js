import { addDoc, getDoc, getDocs, collection, doc, onSnapshot, where, updateDoc, query } from 'firebase/firestore'
import { ref, getDownloadURL, getStorage } from 'firebase/storage';
import { Alert } from 'react-native';

export async function insertSubDoc(db, Collection, data,MsgWin, IdDoc,subCollection){
    const col = collection(db, Collection);
    try {
        const docRef = await addDoc(collection(col,IdDoc, subCollection), data).then(Alert.alert(MsgWin)).catch(e=>Alert.alert(e))
        console.log("Document written with ID: ", docRef.id);
        return docRef.id
    } catch (e) {
        alert("Erreur lors de l'enregistrement de l'évènement")
        console.error("Erreur lors de l'ajout du document: ", e);
        return e
    }
}

export async function updateSubDoc(db, col, data,MsgWin, IdDoc,subCollection, IdSubDoc){
    const Collection = collection(db, col );
    const subCollectionRef = collection(Collection,IdDoc, subCollection)
    const DocRef = doc(subCollectionRef,IdSubDoc)
    await updateDoc(DocRef,data).then(Alert.alert(MsgWin))
}

export async function updateDocument(db, col, IdDoc, data, MsgWin){
    const Collection = collection(db, col );
    const DocRef = doc(Collection,IdDoc)
    await updateDoc(DocRef,data).then(Alert.alert(MsgWin))
}

export async function selectSubDoc(db, col, MsgWin, IdDoc,subCollection, IdSubDoc){
    const Collection = collection(db, col );
    const subCollectionRef = collection(Collection,IdDoc, subCollection)
    const EventRef = doc(subCollectionRef,IdSubDoc)
    const Doc = await getDoc(EventRef)
    console.log(MsgWin)
    return Doc.data()
}
    export async function selectSubCol(db,col,Id,subCol){
    const Collection = collection(db, col);
    const subcollections = collection(Collection,Id, subCol)
    const q = query(subcollections)
    const querySnapshot = await getDocs(q);
    const result = querySnapshot.docs.map( (docRef) => [{id: docRef.id ,...docRef.data()}] )
    return result
}

export async function selectCol(db,col){
    const Collection = collection(db, col);
    const q = query(Collection)
    const querySnapshot = await getDocs(q);
    return querySnapshot
}

export async function insertDoc(db, col, data, MsgWin){
    const Collection = collection(db, col);
    try {
        const docRef = await addDoc(Collection, data).then(console.log(MsgWin)).catch(e=>Alert.alert(e))
        console.log("Document written with ID: ", docRef.id);
        return docRef.id
    } catch (e) {
        console.error("Erreur lors de l'ajout du document: ", e);
        return e
    }
}
export async function checkDocConds(db, col, argument1, value1, argument2, value2){
    const q = query(collection(db, col), where(argument1, "==", value1), where(argument2, "==", value2));
    const querySnapshot = await getDocs(q);
    const result = querySnapshot.docs.map( (docRef) => docRef )
    return result
}

export async function checkDocCond(db, col, argument, value){
    const q = query(collection(db, col), where(argument, "==", value));
    const querySnapshot = await getDocs(q);
    return querySnapshot
}

export async function selectDoc(db,col,ID){
    const docRef = doc(db,col,ID);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
        return {id: docSnap.id ,...docSnap.data()}
    } else {
        return null
    }
}

// export async function getImage(path){
//     const storage = getStorage()
//     const refImage = ref(storage,path)
//     const linkImage = await getDownloadURL(refImage).then((image)=>{
//         return image
//     }).catch((e)=> e)
//     console.log(linkImage)
//     return linkImage
// }