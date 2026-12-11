# Regras TypeScript e JavaScript

Complemento das [regras comuns](comum.md) para projetos Node, web e afins.

- TypeScript estrito ligado. `any` só com motivo escrito ao lado; prefira `unknown` com validação na fronteira.
- Valide entrada externa na borda do sistema: corpo de requisição, variável de ambiente, resposta de API. Dentro do sistema, confie nos tipos.
- `async` sempre com tratamento de erro no caminho. Promise sem `await` e sem `.catch` é erro esperando acontecer.
- Dinheiro em centavos inteiros. Data com fuso explícito, guardada em UTC.
- Dependência nova só com motivo: tamanho, manutenção e licença conferidos. Resolver com a biblioteca padrão em dez linhas ganha de pacote abandonado.
- Nome de arquivo e pasta no padrão do projeto. Misturar `kebab-case`, `camelCase` e `PascalCase` no mesmo repo é dívida visual permanente.
- Teste a regra de negócio e o bug corrigido. Componente visual se confere na tela, nos tamanhos que o usuário usa.
