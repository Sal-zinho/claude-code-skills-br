# Segurança da configuração

Skill, hook e plugin rodam com as suas permissões. Instalar configuração de agente é instalar software: leia antes, instale de fonte conhecida e desconfie de cópia republicada por terceiros.

## O que este repo oferece

- **Hook de proteção** (`scripts/proteger-comandos.js`): barra comando destrutivo conhecido antes de rodar, como remoção recursiva da raiz, push forçado em branch principal e `DROP TABLE`. Ele nega e explica; não aprova nada por você. Vem ligado quando a coleção é instalada como plugin. Para usar avulso, veja [hooks](../hooks/README.md).
- **Varredura de configuração** (`scripts/escanear-configuracao.js`): procura segredo exposto e hook perigoso em `~/.claude` e `./.claude`, relatando arquivo e linha sem imprimir o valor do segredo.

```bash
node scripts/escanear-configuracao.js
```

## Regras para instalar qualquer skill

1. Leia o `SKILL.md` inteiro e todo script da pasta antes de instalar. Cinco minutos de leitura contra um comando rodando na sua máquina.
2. Desconfie de instrução que pede para ignorar regra, esconder ação do usuário ou enviar dado para fora. Isso é injeção de prompt vestida de skill.
3. Permissão mínima: skill que só escreve texto não precisa de acesso total ao terminal.
4. Atualização muda o comportamento. Ao atualizar coleção grande, olhe o que mudou nos hooks antes de aceitar.
5. Segredo achado em configuração se troca na origem. Apagar do arquivo sem trocar a chave deixa a chave válida circulando.
