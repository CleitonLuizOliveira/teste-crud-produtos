export interface ProdutoRequest {
  nome: string
  preco: string
  ativo: boolean
}

export interface Produto extends ProdutoRequest {
  id: number
  data_cadastro: string
}