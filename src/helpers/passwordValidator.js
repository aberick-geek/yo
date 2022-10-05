export function passwordValidator(password) {
  if (!password) return "Vous n'avez pas entré le mot de passe"
  if (password.length < 6) return 'Le mot de passe doit contenir au moins 6 caracteres'
  return ''
}
