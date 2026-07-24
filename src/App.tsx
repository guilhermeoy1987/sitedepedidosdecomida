import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

import { Provider } from 'react-redux'
import { store } from './store'

import Home from './Pages/Home'
import Perfil from './Pages/Perfil'
import Footer from './Components/Estrutura/Footer'
import Cart from './Components/Funcionalidades/Cart'
import Checkout from './Components/Funcionalidades/Checkout'
import { GlobalStyles } from './styles'

function App() {
  return (
    <Provider store={store}>
      <GlobalStyles />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/perfil/:id" element={<Perfil />} />
        </Routes>
        <Footer />
        <Cart />
        <Checkout /> {}
        <ToastContainer position="bottom-right" autoClose={3000} />
      </BrowserRouter>
    </Provider>
  )
}

export default App
