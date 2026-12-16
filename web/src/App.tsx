import { useEffect, useState } from 'react'

import { listarProdutos } from './api'
import type { Produto } from './types'
import ProdutoSearch from './components/ProdutoSearch'
import ProdutoList from './components/ProdutoList'

import './App.css'

function App() {
  const [produtos, setProdutos] = useState<Produto[]>([])
  const [busca, setBusca] = useState('')
  const [loading, setLoading] = useState(true)
  const [erro, setErro] = useState('')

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
  }, [busca])

  function handleBusca(value: string) {
    setLoading(true)
    setErro('')
    setBusca(value)
  }

  return (
    <main>
      <h1>Cadastro de produtos</h1>

      <section>
        <h2>Produtos cadastrados</h2>

        <ProdutoSearch
          value={busca}
          onChange={handleBusca}
        />

        {loading && <p>Carregando produtos...</p>}

        {erro && <p role="alert">{erro}</p>}

        {!loading && !erro && (
          <ProdutoList produtos={produtos} />
        )}
      </section>
    </main>
  )
}

export default App