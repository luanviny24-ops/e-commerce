import { useEffect, useState } from "react"
import {
    listarProdutos,
    excluirProduto,
    atualizarProduto
} from "../../database/db"
import { useDialog } from "../../context/useDialog"
import "./ListaProdutosAdmin.css"

/**
 * Listagem administrativa com suporte a edição e exclusão de produtos no IndexedDB.
 */
export default function ListaProdutosAdmin() {
    const { abrirAlerta, abrirConfirmacao } = useDialog()
    const [produtos, setProdutos] = useState([])
    const [editando, setEditando] = useState(null)

    const carregarProdutos = async () => {
        const dados = await listarProdutos()
        setProdutos(dados)
    }

    useEffect(() => {
        // Flag de cleanup evita race condition e setState após desmontagem caso a rota mude
        // antes de o IndexedDB responder (também atende à regra react-hooks/set-state-in-effect)
        let ativo = true
        const carregarInicial = async () => {
            const dados = await listarProdutos()
            if (ativo) setProdutos(dados)
        }
        carregarInicial()
        return () => {
            ativo = false
        }
    }, [])

    const deletarProduto = async (id) => {
        // Aguarda a resposta booleana da Promise do modal em vez de usar window.confirm()
        const confirmar = await abrirConfirmacao("Deseja excluir este produto?", {
            titulo: "Excluir produto",
            textoConfirmar: "Excluir",
            textoCancelar: "Cancelar"
        })

        if (!confirmar) return

        await excluirProduto(id)
        await carregarProdutos()
    }

    const iniciarEdicao = (produto) => {
        // Cria uma cópia superficial para editar no formulário sem mutar o item da lista
        setEditando({ ...produto })
    }

    const salvarEdicao = async (e) => {
        e.preventDefault()

        try {
            await atualizarProduto(editando.id, {
                nome: editando.nome,
                foto: editando.foto,
                descricao: editando.descricao,
                preco: Number(editando.preco),
                categoria: editando.categoria
            })

            await abrirAlerta("Produto atualizado!", {
                titulo: "Sucesso",
                tipo: "sucesso"
            })
            setEditando(null)
            await carregarProdutos()

        } catch (erro) {
            await abrirAlerta("Erro ao atualizar produto: " + erro.message, {
                titulo: "Erro ao atualizar",
                tipo: "erro"
            })
        }
    }

    return (
        <section>
            <h2>Gerenciar produtos</h2>

            {produtos.length === 0 ? (
                <p>Nenhum produto cadastrado.</p>
            ) : (
                <ul>
                    {produtos.map((produto) => (
                        <li key={produto.id}>
                            <strong>{produto.nome}</strong>
                            {" - "}
                            {Number(produto.preco).toLocaleString("pt-BR", {
                                style: "currency",
                                currency: "BRL"
                            })}

                            {" "}

                            <button
                                onClick={() => iniciarEdicao(produto)}
                            >
                                Editar
                            </button>

                            <button
                                onClick={() => deletarProduto(produto.id)}
                            >
                                Excluir
                            </button>
                        </li>
                    ))}
                </ul>
            )}

            {editando && (
                <div>
                    <hr />
                    <h3>Editando: {editando.nome}</h3>

                    <form onSubmit={salvarEdicao}>
                        <input
                            type="text"
                            placeholder="Nome"
                            value={editando.nome}
                            onChange={(e) => setEditando({
                                ...editando,
                                nome: e.target.value
                            })}
                            required
                        />

                        <input
                            type="text"
                            placeholder="Caminho da foto"
                            value={editando.foto}
                            onChange={(e) => setEditando({
                                ...editando,
                                foto: e.target.value
                            })}
                            required
                        />

                        <textarea
                            placeholder="Descrição"
                            value={editando.descricao}
                            onChange={(e) => setEditando({
                                ...editando,
                                descricao: e.target.value
                            })}
                            required
                        />

                        <input
                            type="number"
                            placeholder="Preço"
                            min="0"
                            step="0.01"
                            value={editando.preco}
                            onChange={(e) => setEditando({
                                ...editando,
                                preco: e.target.value
                            })}
                            required
                        />

                        <select
                            value={editando.categoria}
                            onChange={(e) => setEditando({
                                ...editando,
                                categoria: e.target.value
                            })}
                            required
                        >
                            <option value="Refrigerantes">Refrigerantes</option>
                            <option value="Energéticos">Energéticos</option>
                            <option value="Sucos">Sucos</option>
                            <option value="Águas">Águas</option>
                            <option value="Alcoólicas">Alcoólicas</option>
                        </select>

                        <button type="submit">
                            Salvar alterações
                        </button>

                        <button
                            type="button"
                            onClick={() => setEditando(null)}
                        >
                            Cancelar
                        </button>
                    </form>
                </div>
            )}
        </section>
    )
}
