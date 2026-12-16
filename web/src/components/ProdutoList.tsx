import type { Produto } from '../types'

interface Props {
  produtos: Produto[]
  onEdit: (produto: Produto) => void
  salvando: boolean
}

export default function ProdutoList({ produtos, onEdit, salvando }: Props) {
  if (!produtos.length) {
    return <p>Nenhum produto encontrado.</p>
  }

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Preço</th>
            <th>Status</th>
            <th>Data de cadastro</th>
            <th>Ações</th>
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
              <td>
                <span className={`status ${produto.ativo ? 'active' : 'inactive'}`}>
                  {produto.ativo ? 'Ativo' : 'Inativo'}
                </span>
              </td>
              <td>
                {new Date(produto.data_cadastro)
                  .toLocaleDateString('pt-BR')}
              </td>
              <td>
                <button
                    type="button"
                    disabled={salvando}
                    onClick={() => onEdit(produto)}
                    className="button-secondary"
                >
                    Editar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}