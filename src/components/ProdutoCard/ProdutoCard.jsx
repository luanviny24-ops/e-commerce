import { useState } from "react"
import { Link } from "react-router-dom"
import ModalCarrinho from "../ModalCarrinho/ModalCarrinho"
import "./ProdutoCard.css"

/**
 * Card de produto da vitrine.
 * Mantém apenas o estado de abertura do modal e delega a lógica de gravação no carrinho ao ModalCarrinho.
 */
function ProdutoCard({ produto }) {
    const [modalAberto, setModalAberto] = useState(false)

    return (
        <div className="produto-card">
            <Link
                to={`/produto/${produto.id}`}
                className="produto-link"
            >
                <img
                    src={produto.foto}
                    alt={produto.nome}
                    width="150"
                />

                <h3>{produto.nome}</h3>
                <p>{produto.descricao}</p>
                <span>{produto.categoria}</span>

                <h2>
                    R$ {Number(produto.preco).toFixed(2)}
                </h2>
            </Link>

            <button
                type="button"
                onClick={() => setModalAberto(true)}
            >
                Adicionar ao carrinho
            </button>

            {/* Montagem condicional dentro do card: evita célula extra no CSS Grid do catálogo
                e reinicia quantidade/confirmação automaticamente quando o modal fecha */}
            {modalAberto && (
                <ModalCarrinho
                    produto={produto}
                    onFechar={() => setModalAberto(false)}
                />
            )}
        </div>
    )
}

export default ProdutoCard
