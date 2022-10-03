import { addDoc, getDoc, getDocs, collection, doc, onSnapshot, where, updateDoc, query } from 'firebase/firestore'
import { Alert } from 'react-native';

export async function insertSubDoc(db, Collection, data,MsgWin, IdDoc,subCollection){
    const promoteur = collection(db, Collection);
    try {
        const docRef = await addDoc(collection(promoteur,IdDoc, subCollection), data).then(Alert.alert(MsgWin)).catch(e=>Alert.alert(e))
        console.log("Document written with ID: ", docRef.id);
        return docRef.id
    } catch (e) {
        alert("Erreur lors de l'enregistrement de l'évènement")
        console.error("Erreur lors de l'ajout du document: ", e);
        return e
    }
}
export async function updateSubDoc(db, Collection, data,MsgWin, IdDoc,subCollection, IdSubDoc){
    const promoteur = collection(db, Collection );
    const subCollectionRef = collection(promoteur,IdDoc, subCollection)
    const EventRef = doc(subCollectionRef,IdSubDoc)
    await updateDoc(EventRef,data).then(Alert.alert(MsgWin))
}
export async function updateDocId(db, Col, IdDoc, data, MsgWin){
    const Collection = collection(db, Col );
    const CollectionRef = doc(Collection,IdDoc)
    await updateDoc(CollectionRef,data).then(Alert.alert(MsgWin)).catch((e)=>console.log(e))
}

export async function selectSubDoc(db, Collection, MsgWin, IdDoc,subCollection, IdSubDoc){
    const promoteur = collection(db, Collection );
    const subCollectionRef = collection(promoteur,IdDoc, subCollection)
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
export async function checkDoc(db, col, argument, value){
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