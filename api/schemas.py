from datetime import datetime
from decimal import Decimal
from typing import Annotated

from pydantic import BaseModel, ConfigDict, Field, StringConstraints


class ProdutoRequest(BaseModel):
    nome: Annotated[str, StringConstraints(
        strip_whitespace=True,
        min_length=1,
        max_length=100
    )]
    preco: Decimal = Field(gt=0, max_digits=10, decimal_places=2)
    ativo: bool = True


class ProdutoResponse(BaseModel):
    id: int
    nome: str
    preco: Decimal
    ativo: bool
    data_cadastro: datetime

    model_config = ConfigDict(from_attributes=True)