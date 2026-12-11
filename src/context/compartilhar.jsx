import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {

  const [cliente, setCliente] = useState(() => {
    const clienteSalvo = localStorage.getItem('cliente');

    return clienteSalvo ? JSON.parse(clienteSalvo) : null;
  });

  function login(dadosCliente) {

    const dados = {
      nome: dadosCliente.nome,
      email: dadosCliente.email
    };

    localStorage.setItem('cliente', JSON.stringify(dados));

    setCliente(dados);
  }

 
  function logout() {
    localStorage.removeItem('cliente');
    setCliente(null);
  }

  return (
    <AuthContext.Provider value={{ cliente, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}