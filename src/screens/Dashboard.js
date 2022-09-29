import MainPromoteur from './accountPromoteur'

export default function Dashboard({route}) {
  return (
    <MainPromoteur id={route.params.id} />
  )
}