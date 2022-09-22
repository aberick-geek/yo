import { db } from '../config/firebase';

export const addItem =  (item) => {
    db.ref('/items').push({
        name: item
    });
}