#!/usr/bin/env node
// Varre a configuração do agente (~/.claude e ./.claude) procurando segredo
// exposto e hook perigoso. Só relata: nunca imprime o valor do segredo,
// nunca altera arquivo nenhum.
//
// Uso: node scripts/escanear-configuracao.js [pasta...]

const fs = require("fs");
const os = require("os");
const path = require("path");

const alvos =
  process.argv.slice(2).length > 0
    ? process.argv.slice(2)
    : [path.join(os.homedir(), ".claude"), path.join(process.cwd(), ".claude")];

const regras = [
  { nome: "chave privada", re: /BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY/ },
  { nome: "service_role do Supabase", re: /service_role/i },
  { nome: "chave de API com cara de real", re: /\b(sk-[A-Za-z0-9_-]{20,}|ghp_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}|AKIA[0-9A-Z]{16}|xox[baprs]-[A-Za-z0-9-]{10,})/ },
  { nome: "token ou senha em texto puro", re: /(api[_-]?key|access[_-]?token|password|senha)\s*[:=]\s*["'][^"'\s]{12,}["']/i },
  { nome: "hook baixando e executando código", re: /(curl|wget)[^|]*\|\s*(sh|bash|powershell)/i },
  { nome: "comando destrutivo em hook ou skill", re: /\brm\s+-[a-z]*r[a-z]*f\s+(\/|~|\*)/i },
  { nome: "permissão ampla demais", re: /"Bash\(\*\)"|"allow"\s*:\s*\[\s*"\*"\s*\]/ },
];

const extensoes = new Set([".md", ".json", ".js", ".ts", ".sh", ".ps1", ".toml", ".yaml", ".yml", ".txt"]);
let achados = 0;
let arquivos = 0;

function varrer(pasta) {
  let itens;
  try {
    itens = fs.readdirSync(pasta, { withFileTypes: true });
  } catch {
    return;
  }
  for (const item of itens) {
    const caminho = path.join(pasta, item.name);
    if (item.isDirectory()) {
      if (item.name === "node_modules" || item.name === ".git") continue;
      varrer(caminho);
    } else if (extensoes.has(path.extname(item.name).toLowerCase())) {
      arquivos++;
      let texto;
      try {
        texto = fs.readFileSync(caminho, "utf8");
      } catch {
        continue;
      }
      texto.split(/\r?\n/).forEach((linha, i) => {
        for (const regra of regras) {
          if (regra.re.test(linha)) {
            achados++;
            console.log(`${caminho}:${i + 1}  ${regra.nome}  (valor não exibido)`);
          }
        }
      });
    }
  }
}

for (const alvo of alvos) varrer(alvo);

console.log(`\n${arquivos} arquivo(s) varrido(s), ${achados} achado(s).`);
if (achados > 0) {
  console.log("Revise cada achado. Segredo exposto precisa ser trocado, não só apagado do arquivo.");
  process.exit(1);
}
console.log("Nada encontrado pelas regras atuais. Isso não é garantia total: leia hooks e skills antes de instalar.");
