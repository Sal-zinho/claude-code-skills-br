#!/usr/bin/env node
// Gera o payload Pix copia e cola (padrão EMV do Banco Central) com CRC16.
// Serve para Pix estático e para conferir o payload gerado pelo seu servidor.
//
// Uso:
//   node gerar-payload-pix.js --chave sua@chave --nome "Loja Exemplo" \
//     --cidade "Sao Paulo" --valor 49.90 --txid PEDIDO123
//
// Valor e txid são opcionais. Sem valor, quem paga digita o valor.

function campo(id, valor) {
  return id + String(valor.length).padStart(2, "0") + valor;
}

function normalizar(texto, maximo) {
  return texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toUpperCase()
    .replace(/[^A-Z0-9 ]/g, "")
    .trim()
    .slice(0, maximo);
}

function crc16(texto) {
  let crc = 0xffff;
  for (let i = 0; i < texto.length; i++) {
    crc ^= texto.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

function gerarPayload({ chave, nome, cidade, valor, txid }) {
  const conta = campo("00", "br.gov.bcb.pix") + campo("01", chave);
  let payload =
    campo("00", "01") +
    campo("26", conta) +
    campo("52", "0000") +
    campo("53", "986");
  if (valor) payload += campo("54", Number(valor).toFixed(2));
  payload +=
    campo("58", "BR") +
    campo("59", normalizar(nome, 25)) +
    campo("60", normalizar(cidade, 15));
  const referencia = (txid || "***").replace(/[^A-Za-z0-9]/g, "").slice(0, 25) || "***";
  payload += campo("62", campo("05", referencia));
  payload += "6304";
  return payload + crc16(payload);
}

if (require.main === module) {
  const args = {};
  for (let i = 2; i < process.argv.length; i += 2) {
    args[process.argv[i].replace(/^--/, "")] = process.argv[i + 1];
  }
  if (!args.chave || !args.nome || !args.cidade) {
    console.error("Uso: --chave CHAVE --nome NOME --cidade CIDADE [--valor 49.90] [--txid PEDIDO123]");
    process.exit(1);
  }
  console.log(gerarPayload(args));
}

module.exports = { gerarPayload, crc16 };
