import styled from 'styled-components'
import { cores } from '../../../styles'

interface ImagemProps {
  foto: string
}

export const Imagem = styled.div<ImagemProps>`
  width: 100%;
  height: 280px;
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
  background-image: url(${(props) => props.foto});
  position: relative;
  color: ${cores.branca};

  &::after {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    content: '';
  }
`

export const BannerContainer = styled.div`
  z-index: 1;
  position: relative;
  max-width: 1024px;
  width: 100%;
  margin: 0 auto;
  padding: 25px 0;
  height: 230px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`

export const Categoria = styled.span`
  font-weight: 100;
  font-size: 32px;
  text-transform: capitalize;
`

export const TituloBanner = styled.h2`
  font-weight: 900;
  font-size: 32px;
`
