# Hooks para Claude Code

Hooks são comandos que o Claude Code roda automaticamente em momentos definidos: antes de usar uma ferramenta, depois de editar um arquivo, quando termina de responder. Eles vivem no `settings.json` do projeto (`.claude/settings.json`) ou do usuário (`~/.claude/settings.json`).

Abaixo, três exemplos úteis. Adapte os comandos ao seu projeto e teste um de cada vez.

## Rodar lint depois de editar

Depois que o Claude edita ou cria um arquivo, roda o lint do projeto. Se o lint falhar, a saída volta para o Claude corrigir.

```json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          { "type": "command", "command": "npm run lint --silent" }
        ]
      }
    ]
  }
}
```

Troque `npm run lint` pelo comando real do projeto. Hook lento em toda edição irrita e é desligado; prefira checagem rápida.

## Bloquear comando perigoso

Antes de rodar comando no terminal, barra os destrutivos mais comuns. O script recebe os dados da chamada e pode negar a execução.

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          { "type": "command", "command": "node .claude/hooks/bloquear-perigoso.js" }
        ]
      }
    ]
  }
}
```

O script lê o JSON da entrada, procura padrões como `rm -rf /`, `git push --force` em branch principal e `DROP TABLE`, e responde negando com o motivo. Mantenha a lista curta e específica do seu projeto: bloquear tudo vira ruído e a pessoa desliga o hook.

## Avisar quando terminar

Quando o Claude termina uma tarefa longa, toca um som ou manda notificação, para você não ficar olhando a tela.

```json
{
  "hooks": {
    "Stop": [
      {
        "hooks": [
          { "type": "command", "command": "powershell -c \"[console]::beep(880,200)\"" }
        ]
      }
    ]
  }
}
```

No Linux, troque por `notify-send "Claude Code" "Tarefa concluída"` ou o comando de som da sua distribuição.

## Regras práticas

- Hook é código seu rodando na sua máquina: leia antes de copiar de qualquer repo, inclusive deste.
- Hook que falha em silêncio não protege nada. Teste provocando a situação que ele deveria pegar.
- Comece com um hook só. Três hooks novos de uma vez e ninguém sabe qual quebrou o fluxo.
