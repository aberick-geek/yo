export function compareArray(tableau1, tableau2) {
    if (tableau1.length !== tableau2.length) return false
  
    let matching = tableau1.filter(val => tableau2.includes(val))
  
    if (matching.length == tableau1.length) return true
  
    return false
  }