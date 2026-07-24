import { useGetRestaurantsQuery } from '../../services/api'
import RestaurantList from '../../Components/Funcionalidades/RestaurantList'
import Loader from '../../Components/Comuns/Loader'
import Hero from '../../Components/Estrutura/Hero'

const Home = () => {
  const { data: restaurantes } = useGetRestaurantsQuery()

  if (!restaurantes) {
    return <Loader />
  }

  return (
    <>
      <Hero />
      <RestaurantList restaurants={restaurantes} />
    </>
  )
}
export default Home
