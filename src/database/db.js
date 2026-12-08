import { openDB } from "idb"

const dbPromise = openDB('meu-db', 2, {
  upgrade(db) {
    if (!db.objectStoreNames.contains('produtos')) {
      db.createObjectStore('produtos', {
        keyPath: 'id',
        autoIncrement: true
      })
    }

    if (!db.objectStoreNames.contains('carrinho')) {
      db.createObjectStore('carrinho', {
        keyPath: 'produtoId'
      })
    }
  }
})

export const salvarProduto = async (produto) => {
    const db = await dbPromise

    return await db.add('produtos', {
        ...produto,
        data: new Date().toISOString(),
        })
}

export const buscarProduto = async (id) => {
    const db = await dbPromise

    return await db.get('produtos', Number(id))
}

export const listarProdutos = async () => {
    const db = await dbPromise

    return await db.getAll('produtos')
}

export const excluirProduto = async (id) => {
    const db = await dbPromise

    return await db.delete('produtos', Number(id))
}

export const atualizarProduto = async (id, produto) => {
    const db = await dbPromise

    return await db.put('produtos', {
        ...produto,
        id: Number(id)
    })
}

export const adicionarAoCarrinho = async (produto) => {
    const db = await dbPromise
    const itemExistente = await db.get('carrinho', produto.id)

    if (itemExistente) {
        return await db.put('carrinho', {
            ...itemExistente,
            quantidade: itemExistente.quantidade + 1
        })
    }

    return await db.put('carrinho', {
        produtoId: produto.id,
        nome: produto.nome,
        preco: produto.preco,
        quantidade: 1
    })
}

export const listarCarrinho = async () => {
    const db = await dbPromise

    return await db.getAll('carrinho')
}

export const atualizarQuantidade = async (produtoId, quantidade) => {
    const db = await dbPromise
    const item = await db.get('carrinho', Number(produtoId))
    if (!item) return
    // Se o item não existe no carrinho, não faz nada
    return await db.put('carrinho', {
        ...item,
        quantidade: quantidade
    })
}

export const removerDoCarrinho = async (produtoId) => {
    const db = await dbPromise

    return await db.delete('carrinho', Number(produtoId))
}