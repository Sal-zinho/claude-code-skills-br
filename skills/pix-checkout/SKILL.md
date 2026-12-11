---
name: pix-checkout
description: Implementa checkout Pix em loja ou sistema brasileiro, com QR Code, copia e cola, confirmação de pagamento e idempotência. Use quando o usuário pedir pagamento via Pix, cobrança Pix, webhook de Pix ou entrega após pagamento.
license: MIT
---

# Checkout Pix

Pix direto funcionando de ponta a ponta: gerar cobrança, mostrar QR e copia e cola, confirmar o pagamento sem confiar no navegador do cliente e entregar uma única vez.

## Antes de começar

Decida o modelo, porque ele muda tudo:

1. **Pix direto na chave do vendedor**, com confirmação manual ou semiautomática. Simples, sem taxa de gateway, mas alguém precisa conferir o recebimento.
2. **Gateway de pagamento** (Mercado Pago, Asaas, Efí e similares), com webhook automático. Tem taxa por transação, mas confirma sozinho em segundos.

Pergunte ao usuário qual modelo ele quer e se ele já tem conta e chave. Nunca invente chave Pix nem peça a senha do banco.

## Passo a passo

1. Gere o payload no servidor, nunca no navegador. O valor, o recebedor e o identificador do pedido (`txid`) nascem no backend a partir do pedido salvo. Se o front monta o payload, o cliente altera o valor.
2. Mostre os dois formatos: QR Code para escanear e o código copia e cola com botão de copiar que copia o payload inteiro, com confirmação visual de que copiou. Payload cortado é a causa número um de "o Pix não funciona".
3. Não exponha a chave Pix crua na tela se ela for telefone ou CPF. O payload já carrega o necessário; na interface mostre só nome do recebedor e valor.
4. Confirmação:
   - Com gateway: webhook valida assinatura, confere valor e `txid`, marca o pedido como pago uma única vez. Webhook chega duplicado: trate como idempotente, segunda chamada não entrega de novo.
   - Manual: botão "já fiz o pagamento" só muda o estado para "aguardando conferência". Quem libera a entrega é a conferência no extrato, não o clique do cliente.
5. Estados do pedido claros e separados: aguardando pagamento, aguardando conferência, pago, entregue, expirado. Cobrança Pix expira; pedido expirado gera cobrança nova, não reaproveita a antiga.
6. Entrega só depois do estado pago, e registrada: o que foi entregue, quando e para quem. Se a entrega falhar no meio, o registro mostra onde parou.

## Armadilhas

- **Confiar no retorno do navegador.** Cliente fechando a aba, editando o valor ou clicando em "já paguei" sem pagar são casos normais, não exceção. A verdade é o webhook ou o extrato.
- **Valor divergente.** Pagamento de valor diferente do pedido não libera entrega automática. Vai para conferência manual com o valor recebido visível.
- **Dois pedidos, mesmo valor.** Sem `txid` único por pedido, dois pagamentos iguais viram um problema de identificação. Um identificador por cobrança, sempre.
- **Taxa de entrega imediata escondida.** Se cobrar a mais para entregar na hora, mostre antes do pagamento, com o total fechado na tela do QR.

## Ferramenta incluída

`scripts/gerar-payload-pix.js` gera o payload copia e cola no padrão EMV do Banco Central, com CRC16, para Pix estático e para conferir o payload que o seu servidor gerou:

```bash
node scripts/gerar-payload-pix.js --chave sua@chave --nome "Loja Exemplo" --cidade "Sao Paulo" --valor 49.90 --txid PEDIDO123
```

## Checklist final

- [ ] Payload gerado no servidor, com valor e `txid` do pedido
- [ ] Copia e cola copia o código inteiro e confirma na tela
- [ ] Webhook ou conferência manual libera a entrega uma única vez
- [ ] Pedido expirado e pagamento divergente têm caminho definido
