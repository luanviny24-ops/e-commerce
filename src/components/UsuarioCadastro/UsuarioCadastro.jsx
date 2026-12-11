import { useState } from 'react';
import { salvarCliente } from '../../database/db';
import { useDialog } from '../../context/useDialog';
import './UsuarioCadastro.css';


/**
 * Formulário de cadastro de clientes com confirmação de senha e persistência local.
 */
function UsuarioCadastro() {
  const { abrirAlerta } = useDialog();

  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [cpf, setCpf] = useState('');
  const [telefone, setTelefone] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');

  async function cadastrarUsuario(e) {
    e.preventDefault();

    if (senha !== confirmarSenha) {
      // Substitui alert() nativo por modal acessível antes de abortar o envio
      await abrirAlerta('As senhas não coincidem!', {
        titulo: 'Atenção',
        tipo: 'erro'
      });
      return;
    }

    const usuario = {
      nome,
      email,
      cpf,
      telefone,
      senha
    };

    try {

    await salvarCliente(usuario);

    await abrirAlerta('Cadastro realizado com sucesso!', {
      titulo: 'Bem-vindo(a)!',
      tipo: 'sucesso'
    });
  }
  catch (error) {
    console.error('Erro ao salvar o cliente:', error);
    await abrirAlerta('Ocorreu um erro ao cadastrar. Por favor, tente novamente.', {
      titulo: 'Erro no cadastro',
      tipo: 'erro'
    });
  }
}

  return (

    <div className="container-login">

    <div className="cadastro-container">

      <h1>Cadastre-se</h1>

      <form onSubmit={cadastrarUsuario} className="form-login">

        <input
          type="text"
          placeholder="Nome completo"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="CPF"
          value={cpf}
          onChange={(e) => setCpf(e.target.value)}
          required
        />

        <input
          type="tel"
          placeholder="Telefone"
          value={telefone}
          onChange={(e) => setTelefone(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Confirme sua senha"
          value={confirmarSenha}
          onChange={(e) => setConfirmarSenha(e.target.value)}
          required
        />

        <button type="submit">
          Cadastrar
        </button>

      </form>

    </div>

    </div>
  );
}

export default UsuarioCadastro;
