import styled from 'styled-components'
import { breackpoints } from '../../../styles'

export const ListContainer = styled.section`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;

  max-width: 1024px;
  width: 100%;
  margin: 80px auto;

  @media (max-width: ${breackpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`
