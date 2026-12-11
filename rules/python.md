# Regras Python

Complemento das [regras comuns](comum.md) para projetos Python.

- Ambiente virtual por projeto, dependência fixada em arquivo de requisitos ou `pyproject.toml`. Script que só roda na sua máquina não está pronto.
- Tipo nas fronteiras: função pública com anotação de entrada e saída. Dentro, clareza ganha de cerimônia.
- Arquivo sempre aberto com `with` e encoding explícito `utf-8`. No Windows, encoding implícito é fonte clássica de acento quebrado.
- Exceção específica, nunca `except:` pelado engolindo tudo. Erro inesperado precisa aparecer com contexto.
- Caminho com `pathlib`, não concatenação de texto com barra. Funciona no Windows e no Linux sem remendo.
- Script que altera arquivo ou banco tem modo de simulação ou confirmação antes do passo destrutivo.
- Teste a regra e o bug corrigido com `pytest`. Dado de teste pequeno e explícito.
