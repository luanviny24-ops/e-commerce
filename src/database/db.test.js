import 'fake-indexeddb/auto'
import { describe, it, expect, beforeEach } from 'vitest'
import {
  adicionarAoCarrinho,
  listarCarrinho,
  atualizarQuantidade,
  removerDoCarrinho
} from './db'

// Produto de exemplo usado em todos os testes
const produto = { id: 1, nome: 'Coca-Cola 2L', preco: 9.99 }

// Antes de cada teste, esvazia o carrinho para um teste não afetar o outro
beforeEach(async () => {
  const itens = await listarCarrinho()
  for (const item of itens) {
    await removerDoCarrinho(item.produtoId)
  }
})

describe('Carrinho', () => {
  it('adiciona um produto novo com quantidade 1', async () => {
    await adicionarAoCarrinho(produto)
    const itens = await listarCarrinho()

    expect(itens).toHaveLength(1)
    expect(itens[0].nome).toBe('Coca-Cola 2L')
    expect(itens[0].quantidade).toBe(1)
  })

  it('aumenta a quantidade ao adicionar o mesmo produto de novo', async () => {
    await adicionarAoCarrinho(produto)
    await adicionarAoCarrinho(produto)
    const itens = await listarCarrinho()

    expect(itens).toHaveLength(1)
    expect(itens[0].quantidade).toBe(2)
  })

  it('atualiza a quantidade de um item', async () => {
    await adicionarAoCarrinho(produto)
    await atualizarQuantidade(1, 5)
    const itens = await listarCarrinho()

    expect(itens[0].quantidade).toBe(5)
  })

  it('remove um item do carrinho', async () => {
    await adicionarAoCarrinho(produto)
    await removerDoCarrinho(1)
    const itens = await listarCarrinho()

    expect(itens).toHaveLength(0)
  })

  it('não quebra ao atualizar um item que não existe', async () => {
    await atualizarQuantidade(999, 3)
    const itens = await listarCarrinho()

    expect(itens).toHaveLength(0)
  })
})