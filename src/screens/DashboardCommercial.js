import MainCommercial from './accountCommercial'
import { useEffect } from 'react'

export default function Dashboard() {
  useEffect(()=>console.log('hey commercial office'),[])

  return (
    <MainCommercial />
  )
}