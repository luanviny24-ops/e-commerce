import UsuarioCadastro from '../components/UsuarioCadastro/UsuarioCadastro';
import { Link } from 'react-router-dom';
import './css/Cadastro.css';

function Cadastro() {

  return (
    <div className="cadastro-container">

      <UsuarioCadastro />

       <Link to="/Login"> Já tem uma conta? Faça login</Link>

    </div>
  );
}

export default Cadastro;