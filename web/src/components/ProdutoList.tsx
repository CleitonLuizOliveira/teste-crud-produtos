import type { Produto } from '../types'

interface Props {
  produtos: Produto[]
}

export default function ProdutoList({ produtos }: Props) {
  if (!produtos.length) {
    return <p>Nenhum produto encontrado.</p>
  }

  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Nome</th>
          <th>Preço</th>
          <th>Status</th>
          <th>Data de cadastro</th>
        </tr>
      </thead>

      <tbody>
        {produtos.map(produto => (
          <tr key={produto.id}>
            <td>{produto.id}</td>
            <td>{produto.nome}</td>
            <td>
              {Number(produto.preco).toLocaleString('pt-BR', {
                style: 'currency',
                currency: 'BRL',
              })}
            </td>
            <td>{produto.ativo ? 'Ativo' : 'Inativo'}</td>
            <td>
              {new Date(produto.data_cadastro)
                .toLocaleDateString('pt-BR')}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}