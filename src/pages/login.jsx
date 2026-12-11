import UsuarioLogin from '../components/UsuarioLogin/UsuarioLogin';
import { Link } from 'react-router-dom';
import NavigateButton from '../components/NavigateButton/NavigateButton';
import './css/Login.css';
function Login() {
  return (
    <div className="login-container">
      <NavigateButton path="/" nome="Voltar" />
      <h1>Entrar na minha conta</h1>

      <UsuarioLogin />

      <p>
        Não possui uma conta?
        <Link to="/Cadastro"> Cadastre-se</Link>
      </p>
    
    </div>
  );
}

export default Login;