export function repeatpasswordValidator(password) {
    if (!password) return "Vous n'avez pas entré le mot de passe"
    if (password.length < 5) return 'Le mot de passe doit contenir au moins 5 caracteres'
    return ''
  }
  