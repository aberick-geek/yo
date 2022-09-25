import MainPromoteur from './accountPromoteur'
import { useEffect } from 'react'

export default function Dashboard() {
  useEffect(()=>console.log('hey promoteur office'),[])
  return (
    <MainPromoteur />
  )
}