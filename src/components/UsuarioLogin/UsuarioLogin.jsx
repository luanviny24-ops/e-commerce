import { useState } from 'react';
import { buscarCliente } from '../../database/db';
import { useAuth } from '../../context/compartilhar';
import { useNavigate } from 'react-router-dom';
import { useDialog } from '../../context/useDialog';
import './UsuarioLogin.css';

/**
 * Formulário de autenticação do cliente com redirecionamento após fechar o modal.
 */
function UsuarioLogin() {

  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');
  const { login } = useAuth();
  const { abrirAlerta } = useDialog();
  const navigate = useNavigate();

  async function entrar(e) {
    e.preventDefault();

    try {
      const cliente = await buscarCliente(usuario);

      if (!cliente) {
        await abrirAlerta('Usuário não encontrado!', {
          titulo: 'Atenção',
          tipo: 'erro'
        });
        return;
      }

      if (cliente.senha !== senha) {
        await abrirAlerta('Senha incorreta!', {
          titulo: 'Atenção',
          tipo: 'erro'
        });
        return;
      }

      login(cliente);

      // `await` garante que o usuário veja e feche o modal de boas-vindas antes da troca de rota
      await abrirAlerta(`Bem-vindo(a), ${cliente.nome}!`, {
        titulo: 'Login realizado',
        tipo: 'sucesso'
      });

      navigate('/'); 
    }
    catch (error) {
      console.error('Erro ao buscar o cliente:', error);
      await abrirAlerta('Ocorreu um erro ao tentar entrar. Por favor, tente novamente.', {
        titulo: 'Erro ao entrar',
        tipo: 'erro'
      });
    }

  }

  return (

    <div className="container-login">

    <form onSubmit={entrar} className="form-login">

      <input
        type="email"
        placeholder="Digite seu e-mail"
        value={usuario}
        onChange={(e) => setUsuario(e.target.value)}
        required 
      />

          
      <input
        type="password"
        placeholder="Digite sua senha"
        value={senha}
        onChange={(e) => setSenha(e.target.value)}
        required
      />

      <button type="submit">
        Entrar
      </button>

    </form>

      </div> 
  );
}

export default UsuarioLogin;
