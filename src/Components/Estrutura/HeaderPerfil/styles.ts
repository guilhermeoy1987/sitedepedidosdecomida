import styled from 'styled-components'
import FundoHeader from '../../../assets/images/Vector.png'
import { cores } from '../../../styles'

export const HeaderContainer = styled.header`
  background-image: url(${FundoHeader});
  background-color: ${cores.salmaoClaro};
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 40px 0;
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);

  .container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-weight: 900;
    font-size: 18px;
    max-width: 1024px;
    width: 100%;
    margin: 0 auto;
    padding: 0 16px;
  }

  a {
    background-color: transparent;
    color: ${cores.salmao};
    text-decoration: none;
  }

  @media (max-width: 768px) {
    padding: 20px 0;

    .container {
      flex-direction: column;
      gap: 16px;
    }
  }
`
