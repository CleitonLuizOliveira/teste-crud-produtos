import { useEffect, useState } from 'react'

import {
  listarProdutos,
  criarProduto,
  atualizarProduto,
} from './api'

import type { Produto, ProdutoRequest } from './types'

import ProdutoSearch from './components/ProdutoSearch'
import ProdutoList from './components/ProdutoList'
import ProdutoForm from './components/ProdutoForm'

import './App.css'

const produtoInicial: ProdutoRequest = {
  nome: '',
  preco: '',
  ativo: true,
}

function App() {
  const [produtos, setProdutos] = useState<Produto[]>([])
  const [busca, setBusca] = useState('')
  const [loading, setLoading] = useState(true)
  const [erro, setErro] = useState('')

  const [produto, setProduto] = useState(produtoInicial)
  const [editandoId, setEditandoId] = useState<number | null>(null)
  const [salvando, setSalvando] = useState(false)
  const [erroForm, setErroForm] = useState('')
  const [refresh, setRefresh] = useState(0)

  useEffect(() => {
    let ignorar = false

    listarProdutos(busca)
      .then(dados => {
        if (!ignorar) setProdutos(dados)
      })
      .catch(error => {
        if (!ignorar) {
          setErro(
            error instanceof TypeError
              ? 'Não foi possível conectar à API.'
              : error.message
          )
        }
      })
      .finally(() => {
        if (!ignorar) setLoading(false)
      })

    return () => {
      ignorar = true
    }
  }, [busca, refresh])

  function handleBusca(value: string) {
    setLoading(true)
    setErro('')
    setBusca(value)
  }

  function handleEdit(item: Produto) {
    setEditandoId(item.id)

    setProduto({
      nome: item.nome,
      preco: item.preco,
      ativo: item.ativo,
    })

    setErroForm('')
  }

  function limparFormulario() {
    setProduto(produtoInicial)
    setEditandoId(null)
    setErroForm('')
  }

  async function handleSubmit() {
    setErroForm('')

    if (!produto.nome.trim()) {
      setErroForm('Informe o nome do produto.')
      return
    }

    if (
      !Number.isFinite(Number(produto.preco)) ||
      Number(produto.preco) <= 0
    ) {
      setErroForm('O preço deve ser maior que zero.')
      return
    }

    setSalvando(true)

    try {
      const dados = {
        ...produto,
        nome: produto.nome.trim(),
      }

      if (editandoId !== null) {
        await atualizarProduto(editandoId, dados)
      } else {
        await criarProduto(dados)
      }

      limparFormulario()

      setLoading(true)
      setErro('')
      setRefresh(value => value + 1)
    } catch (error) {
      setErroForm(
        error instanceof TypeError
          ? 'Não foi possível conectar à API.'
          : error instanceof Error
            ? error.message
            : 'Não foi possível salvar o produto.'
      )
    } finally {
      setSalvando(false)
    }
  }

  return (
    <main>
      <h1>Cadastro de produtos</h1>

      <section>
        <ProdutoForm
          produto={produto}
          editando={editandoId !== null}
          salvando={salvando}
          erro={erroForm}
          onChange={setProduto}
          onSubmit={handleSubmit}
          onCancel={limparFormulario}
        />
      </section>

      <section>
        <h2>Produtos cadastrados</h2>

        <ProdutoSearch
          value={busca}
          onChange={handleBusca}
        />

        {loading && <p>Carregando produtos...</p>}

        {erro && <p role="alert">{erro}</p>}

        {!loading && !erro && (
          <ProdutoList
            produtos={produtos}
            onEdit={handleEdit}
            salvando={salvando}
          />
        )}
      </section>
    </main>
  )
}

export default App