---
name: debug-windows
description: Depura problema de desenvolvimento no Windows: PowerShell, encoding e BOM, PATH, variável de ambiente, caminho com espaço e OneDrive, SSH. Use quando comando não é encontrado, script para no meio ou ferramenta não roda pelo terminal.
license: MIT
---

# Depuração no Windows

Os problemas de Windows que mais comem tempo de dev brasileiro, com a causa real e a correção que funciona.

## Encoding e BOM

- `Set-Content -Encoding UTF8` no PowerShell 5.1 grava BOM no início do arquivo. Ferramentas que leem o arquivo como código ou configuração podem quebrar no primeiro caractere, com erro apontando para a linha 1 sem explicar nada.
- Para escrever arquivo sem BOM:

```powershell
[IO.File]::WriteAllText($caminho, $texto, (New-Object System.Text.UTF8Encoding($false)))
```

- Acento quebrado no terminal costuma ser página de código. `chcp 65001` coloca o console em UTF-8 na sessão atual.

## PowerShell e scripts

- Script enviado por stdin (`powershell -Command -`) pode parar em silêncio no primeiro bloco multilinha, como um `foreach` com chaves. Script com bloco vai para arquivo `.ps1` e roda com `powershell -File`.
- Política de execução bloqueando script local: `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` resolve para o usuário atual, sem abrir o sistema inteiro.
- Variável de ambiente nova só vale para processo novo. Depois de cadastrar, feche e reabra o terminal e o editor. "Não pegou" quase sempre é processo antigo.
- `$env:VARIAVEL` dentro de aspas duplas em comando remoto pode ser expandido pela máquina errada. Quando o comando atravessa SSH ou outro shell, prefira `-EncodedCommand` ou aspas simples.

## Caminhos

- Caminho com espaço exige aspas sempre, inclusive dentro de script e de arquivo de configuração.
- A Área de Trabalho visível pode ser a do OneDrive (`C:\Users\<usuario>\OneDrive\Desktop`), não a local. Arquivo "salvo no Desktop" que não aparece costuma estar na outra pasta. Para arquivo que a pessoa precisa ver e clicar, Downloads é o lugar previsível.
- Ferramenta instalada fora do PATH não é encontrada pelo nome. Confira com `Get-Command nome` e, se preciso, chame pelo caminho completo ou ajuste o PATH do usuário.

## Processo e serviço

- Processo iniciado em segundo plano dentro de uma sessão SSH morre quando a sessão fecha, porque o Windows encerra a árvore de processos da sessão. Trabalho longo roda como tarefa agendada ou serviço, com log em arquivo para conferir depois.
- Antes de dizer que algo "está rodando", confira: processo existe, log recente mostra atividade e o resultado esperado aconteceu. Processo vivo não prova trabalho feito.

## Checklist final

- [ ] Erro reproduzido e causa identificada, não só sintoma tratado
- [ ] Correção testada num terminal novo
- [ ] Arquivo gerado conferido, sem BOM nem caminho errado
