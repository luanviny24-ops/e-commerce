import { useState } from "react"
import { salvarProduto, salvarProdutosEmLote } from "../../database/db"
import { useDialog } from "../../context/useDialog"
import "./CadastroProduto.css"

/**
 * Formulários de cadastro unitário e em lote (JSON) de produtos no painel admin.
 */
export default function CadastroProduto() {
    const { abrirAlerta } = useDialog()
    const [nome, setNome] = useState("")
    const [foto, setFoto] = useState("")
    const [descricao, setDescricao] = useState("")
    const [preco, setPreco] = useState("")
    const [categoria, setCategoria] = useState("")
    const [lote, setLote] = useState("")

    const cadastrar = async (e) => {
        e.preventDefault()

        await salvarProduto({
            nome,
            foto,
            descricao,
            preco: Number(preco),
            categoria
        })

        // Aguarda o usuário fechar o modal antes de limpar os campos do formulário
        await abrirAlerta("Produto cadastrado!", {
            titulo: "Cadastro realizado",
            tipo: "sucesso"
        })

        setNome("")
        setFoto("")
        setDescricao("")
        setPreco("")
        setCategoria("")
    }

    const cadastrarLote = async (e) => {
        e.preventDefault()

        try {
            const produtos = JSON.parse(lote)

            if (!Array.isArray(produtos) || produtos.length === 0) {
                throw new Error("Informe uma lista de produtos.")
            }

            for (const produto of produtos) {
                if (
                    !produto.nome?.trim() ||
                    !produto.foto?.trim() ||
                    !produto.descricao?.trim() ||
                    produto.preco === undefined ||
                    produto.preco === "" ||
                    !Number.isFinite(Number(produto.preco)) ||
                    Number(produto.preco) < 0 ||
                    !produto.categoria?.trim()
                ) {
                    throw new Error("Existem produtos com campos inválidos.")
                }
            }

            await salvarProdutosEmLote(produtos)

            await abrirAlerta(`${produtos.length} produtos cadastrados!`, {
                titulo: "Cadastro em lote",
                tipo: "sucesso"
            })
            setLote("")

        } catch (erro) {
            await abrirAlerta("Erro no cadastro em lote: " + erro.message, {
                titulo: "Erro no cadastro",
                tipo: "erro"
            })
        }
    }

    return (
        <div>
            <h1>Cadastrar produto</h1>

            {/* Cadastro individual */}
            <form onSubmit={cadastrar}>
                <input
                    type="text"
                    placeholder="Nome do produto"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="URL"
                    value={foto}
                    onChange={(e) => setFoto(e.target.value)}
                    required
                />

                <textarea
                    placeholder="Descrição"
                    value={descricao}
                    onChange={(e) => setDescricao(e.target.value)}
                    required
                />

                <input
                    type="number"
                    placeholder="Preço"
                    step="0.01"
                    min="0"
                    value={preco}
                    onChange={(e) => setPreco(e.target.value)}
                    required
                />

                <select
                    value={categoria}
                    onChange={(e) => setCategoria(e.target.value)}
                    required
                >
                    <option value="">Selecione uma categoria</option>
                    <option value="Refrigerantes">Refrigerantes</option>
                    <option value="Energéticos">Energéticos</option>
                    <option value="Sucos">Sucos</option>
                    <option value="Águas">Águas</option>
                    <option value="Alcoólicas">Alcoólicas</option>
                </select>

                <button type="submit">
                    Cadastrar produto
                </button>
            </form>

            <hr />

            {/* Cadastro em lote */}
            <h2>Cadastro em lote</h2>

            <p>
                Cole abaixo uma lista de produtos no formato JSON.
            </p>

            <form onSubmit={cadastrarLote}>
                <textarea
                    placeholder="Cole seu JSON aqui..."
                    value={lote}
                    onChange={(e) => setLote(e.target.value)}
                    rows={12}
                    style={{ width: "100%" }}
                    required
                />

                <button type="submit">
                    Cadastrar todos os produtos
                </button>
            </form>
        </div>
    )
}
