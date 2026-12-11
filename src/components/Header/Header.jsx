import { Link } from "react-router-dom";
import { useAuth } from "../../context/compartilhar";
import "./Header.css";

export default function Header() {
    const { cliente, logout } = useAuth();

    return (
        <header className="header">
            <div className="logo">
                <h1>DrinkALot</h1>
            </div>

            <nav>
                <Link to="/Carrinho">
                    <button>Carrinho</button>
                </Link>

            {cliente ? (
                <div>
                <p>Bem-vindo(a), {cliente.nome}!</p>
                <button onClick={logout}>Sair</button>
                </div>
            ) : (
                <div>
                <Link to="/Login">
                    <button>Login</button>
                </Link>
                </div>
            )}
                    
            </nav>
            
        </header>
        
    )
}
