import { useEffect, useState } from "react"
import { useParams, Link } from "react-router-dom"
import { buscarProduto } from "../database/db"
import ModalCarrinho from "../components/ModalCarrinho/ModalCarrinho"
import "./css/ProdutoDetalhe.css"

/**
 * Página de detalhes do produto selecionado via parâmetro `:id` da URL.
 */
export default function ProdutoDetalhe() {
    const { id } = useParams()
    const [produto, setProduto] = useState(null)
    const [carregando, setCarregando] = useState(true)
    const [modalAberto, setModalAberto] = useState(false)

    useEffect(() => {
        const carregarProduto = async () => {
            const dados = await buscarProduto(id)
            setProduto(dados)
            setCarregando(false)
        }

        carregarProduto()
    }, [id])

    if (carregando) {
        return <p>Carregando produto...</p>
    }

    if (!produto) {
        return (
            <section>
                <h1>Produto não encontrado!</h1>
                <Link to="/">Voltar ao catálogo</Link>
            </section>
        )
    }

    return (
        <section className="produto-detalhe">
            <Link to="/">← Voltar ao catálogo</Link>

            <img
                src={produto.foto}
                alt={produto.nome}
                width="300"
            />

            <h1>{produto.nome}</h1>
            <p>{produto.descricao}</p>
            <span>{produto.categoria}</span>

            <h2>
                {Number(produto.preco).toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL"
                })}
            </h2>
            <button type="button" onClick={() => setModalAberto(true)}>
                Adicionar ao carrinho
            </button>

            {/* Reaproveita o mesmo ModalCarrinho da vitrine na tela de detalhes */}
            {modalAberto && (
                <ModalCarrinho
                    produto={produto}
                    onFechar={() => setModalAberto(false)}
                />
            )}
        </section>
    )
}
