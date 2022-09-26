import MainCommercial from './accountCommercial'
import { useEffect } from 'react'

export default function Dashboard({route}) {
  const id = route.params.IDCommercial
  useEffect(()=>console.log(id),[])

  return (
    <MainCommercial />
  )
}