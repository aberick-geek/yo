export function phoneValidator(tel) {
    const re = /^6[5-9]{1}[0-9]{7}$/
    if (!tel) return "Le numero de telephone ne peut pas être vide."
    if (!re.test(tel)) return 'Ooops! Entrez un numero de telephone valide'
    return ''
  }