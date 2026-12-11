#!/usr/bin/env node
// Instalador manual da coleção, para quem prefere copiar os arquivos em vez
// de usar o plugin. Sem dependências, funciona no Windows, Linux e macOS.
//
// Uso:
//   node scripts/instalar.js --listar
//   node scripts/instalar.js whatsapp-baileys-bot pix-checkout
//   node scripts/instalar.js --tudo
//   node scripts/instalar.js --projeto --tudo     instala em ./.claude
//   node scripts/instalar.js --regras             copia também as regras

const fs = require("fs");
const os = require("os");
const path = require("path");

const raiz = path.join(__dirname, "..");
const args = process.argv.slice(2);
const noProjeto = args.includes("--projeto");
const tudo = args.includes("--tudo");
const comRegras = args.includes("--regras");
const pedidos = args.filter((a) => !a.startsWith("--"));
const destinoBase = noProjeto
  ? path.join(process.cwd(), ".claude")
  : path.join(os.homedir(), ".claude");

function listar(pasta) {
  try {
    return fs
      .readdirSync(path.join(raiz, pasta), { withFileTypes: true })
      .filter((i) => i.isDirectory())
      .map((i) => i.name)
      .sort();
  } catch {
    return [];
  }
}

const skills = listar("skills");

if (args.includes("--listar") || (pedidos.length === 0 && !tudo)) {
  console.log("Skills disponíveis:\n  " + skills.join("\n  "));
  console.log("\nInstale com: node scripts/instalar.js <skill> [...] ou --tudo");
  process.exit(0);
}

const escolhidas = tudo ? skills : pedidos;
const invalidas = escolhidas.filter((s) => !skills.includes(s));
if (invalidas.length > 0) {
  console.error("Skill não encontrada: " + invalidas.join(", "));
  console.error("Veja as opções com --listar");
  process.exit(1);
}

for (const skill of escolhidas) {
  const destino = path.join(destinoBase, "skills", skill);
  fs.cpSync(path.join(raiz, "skills", skill), destino, { recursive: true });
  console.log("skill instalada: " + skill);
}

const agents = fs
  .readdirSync(path.join(raiz, "agents"))
  .filter((f) => f.endsWith(".md"));
for (const agent of agents) {
  const destino = path.join(destinoBase, "agents", agent);
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  fs.copyFileSync(path.join(raiz, "agents", agent), destino);
  console.log("agent instalado: " + agent.replace(/\.md$/, ""));
}

if (comRegras) {
  for (const regra of fs.readdirSync(path.join(raiz, "rules"))) {
    if (!regra.endsWith(".md")) continue;
    const destino = path.join(destinoBase, "rules", regra);
    fs.mkdirSync(path.dirname(destino), { recursive: true });
    fs.copyFileSync(path.join(raiz, "rules", regra), destino);
    console.log("regra instalada: " + regra.replace(/\.md$/, ""));
  }
}

console.log("\nDestino: " + destinoBase);
console.log("Reinicie o Claude Code para carregar.");
