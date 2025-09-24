import { BrowserRouter, Routes, Route } from 'react-router-dom'
import EnemigoGet from './EnemigoGet'
import CrearEnemigo from './CrearEnemigo'
import ActualizarEnemigo from './ActualizarEnemigo'


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<EnemigoGet />} />
        <Route path='/enemigo/crear' element={<CrearEnemigo />} />
        <Route path='/enemigo/actualizar/:id_enemigo' element={<ActualizarEnemigo />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App