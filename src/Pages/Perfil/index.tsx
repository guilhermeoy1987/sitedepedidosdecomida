import { useParams } from 'react-router-dom'

import Banner from '../../Components/Estrutura/Banner'
import HeaderPerfil from '../../Components/Estrutura/HeaderPerfil'
import ProductList from '../../Components/Funcionalidades/ProductList'
import { useGetPratosQuery } from '../../services/api'
import { Container } from '../../styles'

const Perfil = () => {
  const { id } = useParams()
  const { data: restaurante } = useGetPratosQuery(id || '')

  if (!restaurante) return <h3>Carregando...</h3>

  return (
    <>
      <HeaderPerfil />

      {}
      <Banner
        capa={restaurante.capa}
        categoria={restaurante.tipo}
        nome={restaurante.titulo}
      />

      {}
      <Container>
        <ProductList pratos={restaurante.cardapio} />
      </Container>
    </>
  )
}
export default Perfil
