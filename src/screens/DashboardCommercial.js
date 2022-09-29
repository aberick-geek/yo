import MainCommercial from './accountCommercial'
import { useEffect } from 'react'

export default function Dashboard({route}) {

  return (
    <MainCommercial id={route.params.id} />
  )
}