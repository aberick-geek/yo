import { addDoc, getDoc, getDocs, collection, doc, onSnapshot, updateDoc, query } from 'firebase/firestore'
import { Alert } from 'react-native';

class City {
    constructor (Date_Creation, Description, Lieu, dateFin, dateDebut,NomEvenement,NomPromoteur ) {
        this.Date_Creation = Date_Creation,
        this.Description = Description;
        this.Lieu = Lieu;
        this.dateFin = dateFin;
        this.dateDebut = dateDebut;
        this.NomEvenement = NomEvenement;
        this.NomPromoteur = NomPromoteur;
    }
    toString() {
        return this.Date_Creation + ', ' + this.Lieu + ', ' + this.Description + ', ' + this.dateDebut + ', ' + this.dateFin + ', ' + this.NomPromoteur + ', ' + this.NomEvenement;
    }
}

const eventConverter = {
    toFirestore: (event) => {
        return {
            Date_Creation: event.Date_Creation,
            Description: event.Description,
            Lieu: event.Lieu,
            dateFin: event.dateFin,
            dateDebut: event.dateDebut,
            NomEvenement: event.NomEvenement,
            NomPromoteur: event.NomPromoteur,
            };
    },
    fromFirestore: (snapshot, options) => {
        const data = snapshot.data(options);
        return new City(data.Date_Creation, data.Description, data.Lieu, data.dateFin, data.dateDebut,data.NomEvenement,data.NomPromoteur);
    }
}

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
export async function update(db, Collection, data,MsgWin, IdDoc,subCollection, IdSubDoc){
    const promoteur = collection(db, Collection );
    const subCollectionRef = collection(promoteur,IdDoc, subCollection)
    const EventRef = doc(subCollectionRef,IdSubDoc)
    await updateDoc(EventRef,data).then(Alert.alert(MsgWin))
}
export async function selectSubDoc(db, Collection, MsgWin, IdDoc,subCollection, IdSubDoc){
    const promoteur = collection(db, Collection );
    const subCollectionRef = collection(promoteur,IdDoc, subCollection)
    const EventRef = doc(subCollectionRef,IdSubDoc)
    const Doc = await getDoc(EventRef)
    return Doc.data()
}
    export async function select(db,col,Id){
    const Collection = collection(db, col);
    const subcollections = collection(Collection,Id, 'evenement').withConverter(eventConverter)
    const q = query(subcollections)
    const querySnapshot = await getDocs(q);
    const result = querySnapshot.docs.map( (docRef) => [{id: docRef.id ,...docRef.data()}] )
    return result
}

export async function notification(db, col){
    const Collection = collection(db, col);
    const subcollections = collection(Collection,'X2EBGQBfUZ0rh8iWoxVx', 'evenement').withConverter(eventConverter)
    const q = query(subcollections)
    const querySnapshot = await getDocs(q);
    const result = querySnapshot.docs.map( (docRef) => [{id: docRef.id ,...docRef.data()}] )
    const event = onSnapshot(q, (querySnapshot) => querySnapshot ,(error) => console.log(error))
    return result
}