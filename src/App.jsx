// Importado antes das páginas para o CSS global carregar primeiro na cascata,
// permitindo que os estilos específicos de componentes/páginas vençam sem "!important".
import "./App.css";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import Inicio from "./pages/inicio";
import Admin from "./pages/admin";
import ProdutoDetalhe from "./pages/ProdutoDetalhe";
import Cadastro from "./pages/Cadastro";
import Login from "./pages/login";
import Carrinho from "./pages/Carrinho";
import { AuthProvider } from "./context/compartilhar";
import { DialogProvider } from "./context/DialogContext";
import { ThemeProvider } from "./context/ThemeContext";

/**
 * Componente raiz que configura tema, autenticação, roteamento e o provedor global de modais.
 */
function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          {/* Mantém uma única instância de ModalDialog acessível a qualquer rota via useDialog() */}
          <DialogProvider>
            <Routes>
              <Route path="/" element={<Inicio />} />
              <Route path="/Cadastro" element={<Cadastro />} />
              <Route path="/Login" element={<Login />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/produto/:id" element={<ProdutoDetalhe />} />
              <Route path="/Carrinho" element={<Carrinho />} />
            </Routes>
          </DialogProvider>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
