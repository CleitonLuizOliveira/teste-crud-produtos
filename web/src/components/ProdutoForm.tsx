import type { ProdutoRequest } from '../types'

interface Props {
  produto: ProdutoRequest
  editando: boolean
  salvando: boolean
  erro: string
  onChange: (produto: ProdutoRequest) => void
  onSubmit: () => void
  onCancel: () => void
}

export default function ProdutoForm({
  produto,
  editando,
  salvando,
  erro,
  onChange,
  onSubmit,
  onCancel,
}: Props) {
  return (
    <form
      onSubmit={event => {
        event.preventDefault()
        onSubmit()
      }}
    >
      <h2>
        {editando ? 'Editar produto' : 'Novo produto'}
      </h2>

      <fieldset disabled={salvando}>
        <label>
          Nome
          <input
            type="text"
            value={produto.nome}
            maxLength={100}
            required
            placeholder="Nome do produto"
            onChange={event =>
              onChange({
                ...produto,
                nome: event.target.value,
              })
            }
          />
        </label>

        <label>
          Preço (R$)
          <input
            type="number"
            value={produto.preco}
            min="0.01"
            max="99999999.99"
            step="0.01"
            required
            placeholder="0,00"
            onChange={event =>
              onChange({
                ...produto,
                preco: event.target.value,
              })
            }
          />
        </label>

        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={produto.ativo}
            onChange={event =>
              onChange({
                ...produto,
                ativo: event.target.checked,
              })
            }
          />
          Produto ativo
        </label>

        {erro && <p role="alert">{erro}</p>}

        <div className="form-actions">
            {editando && (
                <button
                className="button-secondary"
                type="button"
                onClick={onCancel}
                >
                Cancelar
                </button>
            )}

            <button type="submit">
                {salvando
                ? 'Salvando...'
                : editando
                    ? 'Salvar alterações'
                    : 'Cadastrar'}
            </button>
        </div>
      </fieldset>
    </form>
  )
}