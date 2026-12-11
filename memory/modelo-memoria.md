# Modelo de memória

Copie cada bloco para o arquivo indicado dentro de `memoria/` no seu projeto.

## memoria/decisoes.md

```markdown
# Decisões

- 2026-01-10: Pagamento via Pix direto na chave da loja, confirmação manual.
  Motivo: volume baixo, taxa de gateway não compensa ainda. Revisar se passar
  de 50 pedidos por mês.
```

## memoria/aprendizados.md

```markdown
# Aprendizados

- Insert no Supabase falhava em silêncio quando o login era com Google,
  porque o id do usuário não estava no estado local. Correção: pegar o id
  da sessão atual antes de gravar e mostrar qualquer erro na tela.
```

## memoria/estado.md

```markdown
# Estado

Atualizado em 2026-01-10.

Pronto: catálogo, checkout Pix, painel de pedidos.
Faltando: e-mail de confirmação, página de troca e devolução.
Próximo passo: testar compra completa no celular e publicar.
```
