import pytest
from fastapi.testclient import TestClient

from main import app

client = TestClient(app)


def test_listar_produtos():
    response = client.get("/produtos")

    assert response.status_code == 200
    assert isinstance(response.json(), list)


@pytest.mark.parametrize(
    "nome, preco, campo",
    [
        ("", "10.00", "nome"),
        ("Produto teste", "0.00", "preco"),
        ("Produto teste", "-5.00", "preco"),
    ],
)
def test_cadastro_com_dados_invalidos(nome, preco, campo):
    response = client.post(
        "/produtos",
        json={
            "nome": nome,
            "preco": preco,
            "ativo": True,
        },
    )

    assert response.status_code == 422

    erros = response.json()["detail"]

    assert any(
        erro["loc"] == ["body", campo]
        for erro in erros
    )