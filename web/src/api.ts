import type { Produto, ProdutoRequest } from './types'

const API_URL = 'http://localhost:8000'

async function request<T>(
  path: string,
  options?: RequestInit
): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, options)

  if (!response.ok) {
    const error = await response.json().catch(() => null)

    throw new Error(
      typeof error?.detail === 'string'
        ? error.detail
        : 'Não foi possível concluir a operação.'
    )
  }

  return response.json()
}

export function listarProdutos(q = '') {
  return request<Produto[]>(
    `/produtos?q=${encodeURIComponent(q)}`
  )
}

export function criarProduto(produto: ProdutoRequest) {
  return request<Produto>('/produtos', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(produto),
  })
}

export function atualizarProduto(
  id: number,
  produto: ProdutoRequest
) {
  return request<Produto>(`/produtos/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(produto),
  })
}