export function validatorInput(wherename ,errorMsg, minLenght) {
    if (!wherename) return errorMsg
    if (typeof(minLenght)==='number') {
      if(wherename.length < minLenght) return 'vous devez entrer un minimum de ' + minLenght + ' caractères'
    }
    return ''
  }
  