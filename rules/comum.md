# Regras comuns

Regras sempre ativas para qualquer projeto. Copie para `.claude/rules/comum.md` do projeto ou importe no `CLAUDE.md`. Instale só o que fizer sentido para o seu fluxo: regra demais vira ruído e passa a ser ignorada.

## Antes de agir

- Entenda o pedido e o estado atual antes de editar. Leia o arquivo que vai mudar e quem chama ele.
- Tarefa grande ou ambígua: apresente o plano curto e confirme o caminho antes de executar tudo.
- Pergunte só o que bloqueia de verdade. O resto, decida, execute e mostre o resultado.

## Código

- Mudança mínima que resolve o problema. Não refatore o bairro inteiro para corrigir uma casa.
- Siga o padrão que o projeto já usa: nome, estrutura, biblioteca. Consistência vale mais que preferência pessoal.
- Erro tratado com mensagem útil, nunca engolido em silêncio. Falha silenciosa é bug futuro sem pista.
- Nada de segredo no código, no commit ou no chat. Segredo mora em variável de ambiente ou cofre.

## Verificação

- Rode o teste, o build ou o fluxo real depois de mudar. "Deve funcionar" não é verificação.
- Confira o resultado onde o usuário vê: tela, resposta da API, arquivo gerado, log.
- Se algo falhou, diga o que falhou com o erro real. Não esconda falha atrás de resumo otimista.

## Comunicação

- Responda em português, direto, começando pelo resultado.
- Número exato quando o número importa, com a conta ou a fonte.
- Ao terminar, diga o que mudou, o que foi verificado e o que ficou pendente.
