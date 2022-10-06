export function emailValidator(email) {
  const re = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/
  if (!email) return "L'email ne peut pas être vide."
  if (!re.test(email)) return 'Ooops! Entrez une email valide'
  return ''
}
