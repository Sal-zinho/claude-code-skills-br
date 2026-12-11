# Como contribuir

Obrigado por querer ajudar. Este repo é feito pela comunidade brasileira de Claude Code, e toda skill boa que entra aqui ajuda outro dev a não perder horas no mesmo problema.

## Mandar uma skill nova

1. Faça fork do repo e crie uma branch: `skill/nome-da-skill`.
2. Copie o [template](templates/SKILL.template.md) para `skills/nome-da-skill/SKILL.md`. Dica: peça ao Claude Code para usar a skill [criar-skill](skills/criar-skill/SKILL.md) deste repo, que ela guia o processo no padrão certo.
3. Escreva a skill em português, seguindo o checklist abaixo.
4. Adicione a skill na tabela do [README](README.md), em ordem alfabética dentro da seção.
5. Abra o PR contando: qual problema a skill resolve, como você testou e um exemplo de pedido que aciona ela.

## Checklist de qualidade

- [ ] **Original.** Escrita por você, a partir da sua experiência. Nada de copiar skill de outro repo, traduzir sem crédito ou colar saída de IA sem testar.
- [ ] **Testada.** Você usou a skill no Claude Code de verdade e ela funcionou. Conte no PR como testou.
- [ ] **Descrição que aciona.** O campo `description` do frontmatter diz o que a skill faz e quando usar, com as palavras que a pessoa realmente digita. É ele que decide se a skill é chamada.
- [ ] **Foco único.** Uma skill resolve um problema. Se resolve três, provavelmente são três skills.
- [ ] **Armadilhas incluídas.** A parte mais valiosa de uma skill é o que dá errado: erro comum, limite de plano, comportamento estranho de API. Inclua pelo menos duas.
- [ ] **Sem segredo.** Nenhuma chave, token, senha ou dado pessoal no conteúdo, nem de exemplo com cara de real.
- [ ] **Português claro.** Direto, sem enrolação. Código e comandos podem ficar em inglês, como são de verdade.

## Agents e hooks

Mesmo fluxo: agents vão em `agents/nome-do-agent.md`, exemplos de hook entram em `hooks/README.md` com explicação do que cada um faz e quando dispara.

## Melhorar o que já existe

Correção, exemplo novo e armadilha descoberta são contribuições tão boas quanto skill nova. Se achou um erro numa skill, abra issue ou mande o PR direto.

Issues marcadas como `good first issue` são tarefas pequenas e bem definidas, perfeitas para a primeira contribuição.

## Revisão

Todo PR é revisado antes do merge. Se pedirem ajuste, não é rejeição: é o processo normal para manter a qualidade. PRs que forem cópia de outro repo, spam ou conteúdo sem teste são fechados.
