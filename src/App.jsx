import { Routes, Route, BrowserRouter } from "react-router-dom"
import Inicio from "./pages/inicio"
import Carrinho from "./pages/carrinho"
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/carrinho" element={<Carrinho />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App