export function validatorInput(wherename,errorMsg, minLenght) {
    if (!wherename) return errorMsg
    if (minLenght) {
      if(wherename.lenght < minLenght) return 'vous devez entrer un minimum de ' + minLenght + ' caractères'
    }
    return ''
  }
  