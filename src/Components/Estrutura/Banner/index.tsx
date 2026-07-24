import { Categoria, Imagem, TituloBanner, BannerContainer } from './styles'

type Props = {
  nome: string
  categoria: string
  capa: string
}

const BannerPerfil = ({ nome, categoria, capa }: Props) => {
  return (
    <Imagem foto={capa}>
      {}
      <BannerContainer>
        <Categoria>{categoria}</Categoria>
        <TituloBanner>{nome}</TituloBanner>
      </BannerContainer>
    </Imagem>
  )
}

export default BannerPerfil
