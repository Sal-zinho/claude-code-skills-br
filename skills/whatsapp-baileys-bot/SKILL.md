---
name: whatsapp-baileys-bot
description: Cria, corrige e mantém bot de WhatsApp com Baileys em Node.js: pareamento, sessão persistente, comandos, figurinhas e reconexão. Use quando o usuário pedir bot de WhatsApp, figurinha, responder comando no WhatsApp, ou colar erro de conexão do Baileys (405, 408, 428, Connection closed).
license: MIT
---

# Bot de WhatsApp com Baileys

Bot funcional com pareamento, sessão persistente, comandos e reconexão automática, sem cair nas armadilhas que fazem o bot morrer em produção.

## Antes de começar

- Node.js 20+ e um número de WhatsApp para o bot. Avise o usuário: Baileys é biblioteca não oficial, existe risco de banimento do número. Use número separado, nunca o pessoal principal.
- Decida onde o bot vai rodar: PC ligado, VPS ou serviço. Bot de WhatsApp precisa de processo vivo 24h; se a máquina dorme, o bot dorme.

## Passo a passo

1. Instale e fixe a versão que pareia. Versões novas do Baileys às vezes quebram o pareamento; se o código de pareamento nunca completa, teste a última versão estável anterior antes de culpar o código.

```bash
npm init -y
npm install @whiskeysockets/baileys qrcode-terminal pino
```

2. Sessão persistente com `useMultiFileAuthState` numa pasta própria, por exemplo `sessao/`. Essa pasta é o login do bot: nunca apague, nunca commite, coloque no `.gitignore`. Perder a pasta significa parear de novo.

3. Pareamento: ofereça os dois caminhos, QR Code no terminal e código de 8 letras (`requestPairingCode`). O código expira rápido; gere um novo a cada tentativa e mostre na hora.

4. Trate `connection.update` por completo:
   - `open`: logue o número conectado. É essa linha que prova que o bot está vivo.
   - `close`: leia o `statusCode` do erro. `loggedOut` (401) significa sessão inválida, só resolve pareando de novo. Os demais pedem reconexão com espera crescente (backoff), nunca loop apertado.
   - Erro 405 costuma ser bloqueio temporário do WhatsApp contra a sessão ou o IP. Não adianta reiniciar em loop: espere, e ele volta sozinho com a sessão salva. Apagar a sessão nesse caso só piora.
   - Erro 408 é timeout de handshake, geralmente transitório. Reconecte uma vez e confira o log.

5. Comandos: escute `messages.upsert`, ignore mensagens do próprio bot (`fromMe`) fora da conversa consigo mesmo, e responda só a comandos com prefixo claro, por exemplo `!ajuda`, `!s`. Sem prefixo, o bot responde a conversa normal e vira spam.

6. Figurinhas: converta para WebP 512x512 com ffmpeg. Estática até 100 KB, animada até 500 KB e no máximo 10 segundos. Preencha o quadrado cortando as bordas em vez de deixar barra, e garanta canal alfa (`format=rgba`) antes de qualquer pad, senão a transparência vira fundo preto.

7. Rodando 24h: use um supervisor de verdade (systemd no Linux, PM2 ou serviço no Windows) com restart automático. Se o ambiente apaga arquivos de sistema ao reiniciar, como algumas VMs fazem com `/etc`, deixe uma cópia da unidade do serviço dentro do projeto e um script ou vigia que restaura.

## Armadilhas

- **"O bot iniciou" não é "o bot conectou".** Processo vivo com erro 405 em loop parece saudável no `systemctl status`. Só confie na linha de conexão aberta no log, ou numa mensagem de teste respondida.
- **Sessão em pasta temporária some.** `/tmp` é limpo sem aviso em vários ambientes. Sessão fica na pasta do projeto, com backup.
- **Responder a si mesmo em loop.** Sem filtrar `fromMe` e sem prefixo de comando, o bot entra em conversa infinita consigo mesmo ou com outro bot.
- **Mídia grande trava o envio.** Vídeo sem converter estoura limite e tempo. Converta e limite duração e tamanho antes de enviar, e tenha um plano B: se a versão animada falhar, mande a estática com um aviso curto.

## Checklist final

- [ ] Log mostra conexão aberta com o número do bot
- [ ] Comando de teste respondido de outro número
- [ ] Pasta de sessão fora do git e com backup
- [ ] Supervisor reinicia o bot sozinho e ele reconecta sem parear de novo
