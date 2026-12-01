import ThemeButton from "../components/theme-button"
import '../App.css'
import '../carrinho.css'
import { useState, useEffect } from "react"
import { listarCarrinho, atualizarQuantidade, removerDoCarrinho } from "../database/db"

export default function Carrinho() {
  const [dark, setDark] = useState(false)
  const tema = dark ? 'temaClaro' : 'temaEscuro'
  const [itens, setItens] = useState([])
  const [erro, setErro] = useState('')

  const carregarCarrinho = async () => {
    try {
      const lista = await listarCarrinho()
      setItens(lista)
      setErro('')
    } catch {
      setErro('Não foi possível carregar o carrinho.')
    }
  }

  useEffect(() => {
    carregarCarrinho()
  }, [])

  const mudarQuantidade = async (item, novaQuantidade) => {
    if (novaQuantidade < 1) return

    try {
      await atualizarQuantidade(item.produtoId, novaQuantidade)
      carregarCarrinho()
    } catch {
      setErro('Não foi possível atualizar a quantidade.')
    }
  }

  const remover = async (produtoId) => {
    try {
      await removerDoCarrinho(produtoId)
      carregarCarrinho()
    } catch {
      setErro('Não foi possível remover o item.')
    }
  }

  const total = itens.reduce((soma, item) => soma + item.preco * item.quantidade, 0)

  return (
    <section id={tema}>
      <ThemeButton dark={dark} onToggle={() => setDark(!dark)} />

      <h1>Carrinho</h1>

      {erro && <p className="erro">{erro}</p>}

      {itens.length === 0 ? (
        <p>Seu carrinho está vazio.</p>
      ) : (
        <>
          <ul className="lista-carrinho">
            {itens.map((item) => (
              <li key={item.produtoId}>
                <span>{item.nome}</span>
                <span>R$ {item.preco.toFixed(2)}</span>

                <button onClick={() => mudarQuantidade(item, item.quantidade - 1)}>-</button>
                <span>{item.quantidade}</span>
                <button onClick={() => mudarQuantidade(item, item.quantidade + 1)}>+</button>

                <span>Subtotal: R$ {(item.preco * item.quantidade).toFixed(2)}</span>
                <button onClick={() => remover(item.produtoId)}>Remover</button>
              </li>
            ))}
          </ul>

          <h2>Total: R$ {total.toFixed(2)}</h2>
        </>
      )}
    </section>
  )
}