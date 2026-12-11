# Memória de projeto

Conversa esquece. Arquivo fica. Esta é uma forma simples de o Claude lembrar das decisões e do estado do projeto entre sessões, em Markdown que você lê, corrige e versiona.

## Como usar

Crie a pasta `memoria/` na raiz do projeto com três arquivos:

- `memoria/decisoes.md`: decisões tomadas e o porquê. Uma decisão por item, com data. Quando uma decisão mudar, risque a antiga e escreva a nova com a data, sem apagar o histórico.
- `memoria/aprendizados.md`: o que quebrou, o que funcionou e a armadilha que não pode repetir. Curto e concreto, com o erro ou sintoma que ensinou.
- `memoria/estado.md`: onde o trabalho parou. O que está pronto, o que falta, o próximo passo. Atualizado ao fim de cada sessão de trabalho.

No `CLAUDE.md` do projeto, uma linha basta para o Claude usar:

```markdown
Antes de trabalhar, leia `memoria/estado.md` e `memoria/decisoes.md`. Ao terminar, atualize `memoria/estado.md` e registre decisão ou aprendizado novo nos arquivos certos.
```

Modelo pronto em [modelo-memoria.md](modelo-memoria.md).

## Regras da memória

- Memória é contexto, não ordem. Se a memória contradiz o código atual ou um pedido novo seu, o presente ganha, e a memória é corrigida.
- Nada de segredo na memória: sem chave, token, senha ou dado pessoal. Memória vai para o git junto com o projeto.
- Item curto e datado vale mais que texto longo sem data. Memória velha sem data vira boato.
- Revise de vez em quando e apague o que não serve mais. Memória inchada custa contexto em toda sessão.
