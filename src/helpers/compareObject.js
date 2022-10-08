export function compareObject(obj1, obj2){
    let result = []
    const Obj1_keys = Object.keys(obj1);
    const Obj2_keys = Object.keys(obj2);
    for (let k of Obj1_keys){
        if(obj1[k] !== obj2[k]){
           result.push(k);
        }
    }
    return result;
}