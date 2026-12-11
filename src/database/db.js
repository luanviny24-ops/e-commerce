import { openDB } from "idb"
import { PRODUTOS_INICIAIS } from "./produtosIniciais"

const SEED_KEY = "drinkalot_produtos_iniciais_v1"
let seedEmAndamento = null

const dbPromise = openDB('meu-db', 3, {
  upgrade(db) {
    if (!db.objectStoreNames.contains('produtos')) {
      db.createObjectStore('produtos', {
         keyPath: 'id',
        autoIncrement: true 
        })
    }
    if (!db.objectStoreNames.contains('clientes')) {
      db.createObjectStore('clientes', {
        keyPath: 'email'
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
// Popula os produtos iniciais uma única vez; o lock via Promise evita inserção duplicada
// quando o StrictMode do React executa o useEffect duas vezes simultaneamente em dev.
const garantirProdutosIniciais = async (db) => {
    if (localStorage.getItem(SEED_KEY) === "true") return

    if (!seedEmAndamento) {
        seedEmAndamento = (async () => {
            const existentes = await db.getAll('produtos')
            const nomesExistentes = new Set(
                existentes.map((item) => item.nome?.trim().toLowerCase())
            )
            const faltantes = PRODUTOS_INICIAIS.filter(
                (item) => !nomesExistentes.has(item.nome.trim().toLowerCase())
            )

            if (faltantes.length > 0) {
                const tx = db.transaction('produtos', 'readwrite')
                await Promise.all(
                    faltantes.map((produto) =>
                        tx.store.add({
                            ...produto,
                            preco: Number(produto.preco),
                            data: new Date().toISOString()
                        })
                    )
                )
                await tx.done
            }

            localStorage.setItem(SEED_KEY, "true")
        })().finally(() => {
            seedEmAndamento = null
        })
    }

    await seedEmAndamento
}

export const buscarProduto = async (id) => {
    const db = await dbPromise
    await garantirProdutosIniciais(db)

    return await db.get('produtos', Number(id))
}

export const listarProdutos = async () => {
    const db = await dbPromise
    await garantirProdutosIniciais(db)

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
export const salvarCliente = async (cliente) => {
    const db = await dbPromise

    return await db.add('clientes', {
        ...cliente,
        dataCadastro: new Date().toISOString()
    })
}

export const buscarCliente = async (email) => {
    const db = await dbPromise

    return await db.get('clientes', email)
}

export const salvarProdutosEmLote = async (produtos) => {
    const db = await dbPromise;
    const tx = db.transaction("produtos", "readwrite");

    try {
        const resultados = await Promise.all(
            produtos.map((produto) =>
                tx.store.add({
                    ...produto,
                    preco: Number(produto.preco),
                    data: new Date().toISOString()
                })
            )
        );

        await tx.done;
        return resultados;
    } catch (erro) {
        tx.abort();
        throw erro;
    }
};

/**
 * Adiciona um produto ao carrinho no IndexedDB acumulando com a quantidade já existente,
 * evitando sobrescrever itens repetidos sempre para 1.
 */
export const adicionarAoCarrinho = async (produto, quantidade = 1) => {
    const db = await dbPromise
    const produtoId = Number(produto.id)

    try {
        const existente = await db.get('carrinho', produtoId)
        const novaQuantidade = (existente?.quantidade ?? 0) + Number(quantidade)

        const resultado = await db.put('carrinho', {
            produtoId,
            nome: produto.nome,
            preco: Number(produto.preco),
            quantidade: novaQuantidade
        })

        return resultado

    } catch (erro) {
        console.error("Erro ao salvar no carrinho:", erro)
        throw erro
    }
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
