import styled from 'styled-components'
import { breackpoints } from '../../../styles'

export const ListContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 32px;

  max-width: 1024px;
  width: 100%;
  margin: 56px auto;
  padding: 0;
  list-style: none;
  @media (max-width: ${breackpoints.tablet}) {
    grid-template-columns: 1fr 1fr;
  }

  @media (max-width: ${breackpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`
export const Container = styled.div`
  max-width: 1024px;
  width: 100%;
  margin: 0 auto;
`
