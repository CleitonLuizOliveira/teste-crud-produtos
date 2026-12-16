from fastapi import FastAPI, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import select
from sqlalchemy.orm import Session

from database import get_db
from models import Produto
from schemas import  ProdutoRequest ,ProdutoResponse

app = FastAPI(title="Cadastro de Produtos")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/produtos", response_model=list[ProdutoResponse])
def listar_produtos(
    q: str | None = None,
    db: Session = Depends(get_db)
):
    consulta = select(Produto)

    if q:
        consulta = consulta.where(
            Produto.nome.icontains(q, autoescape=True)
        )

    consulta = consulta.order_by(Produto.id)

    return db.scalars(consulta).all()


@app.post(
    "/produtos",
    response_model=ProdutoResponse,
    status_code=status.HTTP_201_CREATED
)
def criar_produto(
    produto: ProdutoRequest,
    db: Session = Depends(get_db)
):
    novo_produto = Produto(**produto.model_dump())

    db.add(novo_produto)
    db.commit()
    db.refresh(novo_produto)

    return novo_produto


@app.put("/produtos/{id}", response_model=ProdutoResponse)
def atualizar_produto(
    id: int,
    produto: ProdutoRequest,
    db: Session = Depends(get_db)
):
    produto_existente = db.get(Produto, id)

    if produto_existente is None:
        raise HTTPException(
            status_code=404,
            detail="Produto não encontrado"
        )

    produto_existente.nome = produto.nome
    produto_existente.preco = produto.preco
    produto_existente.ativo = produto.ativo

    db.commit()
    db.refresh(produto_existente)

    return produto_existente