import { addDoc, getDocs, collection, doc, updateDoc, query } from 'firebase/firestore'
import { Alert } from 'react-native';

export async function insert(db,data,MsgWin){
    const promoteur = collection(db, 'Promoteurs');
    try {
        const docRef = await addDoc(collection(promoteur,'X2EBGQBfUZ0rh8iWoxVx', 'evenement'), data).then(Alert.alert(MsgWin)).catch(e=>Alert.alert(e))
        console.log("Document written with ID: ", docRef.id);
        return docRef.id
    } catch (e) {
        alert("Erreur lors de l'enregistrement de l'évènement")
        console.error("Erreur lors de l'ajout du document: ", e);
        return e
    }
}
export async function update(db, data,MsgWin){
    const promoteur = collection(db, 'Promoteurs');
    const evenement = collection(promoteur,'X2EBGQBfUZ0rh8iWoxVx', 'evenement')
    const EventRef = doc(evenement,'7LHW4dGRasVh75olq8wO')
    await updateDoc(EventRef,data).then(Alert.alert(MsgWin))
}
export async function select(db,col){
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
            return new City(data.Date_Creation, data.Description, data.Lieu, date.dateFin, data.dateDebut,data.NomEvenement,data.NomPromoteur);
        }
    }
    const promoteur = collection(db, col);
    const evenement = collection(promoteur,'X2EBGQBfUZ0rh8iWoxVx', 'evenement')
    const q = query(evenement)
    let result = []
    const querySnapshot = await getDocs(q);
    querySnapshot.forEach((doc) => {
        result.push(doc.data());
      })
      console.log(result)
    return result
}