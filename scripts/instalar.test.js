const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { test } = require("node:test");

function cenario(t) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "skills-br-instalar-"));
  t.after(() => fs.rmSync(tmp, { recursive: true, force: true }));
  const projeto = path.join(tmp, "projeto");
  const home = path.join(tmp, "home");
  const repo = path.join(tmp, "colecao");
  const script = path.join(repo, "scripts", "instalar.js");
  const destino = path.join(projeto, ".claude");
  function gravar(arquivo, conteudo) {
    fs.mkdirSync(path.dirname(arquivo), { recursive: true });
    fs.writeFileSync(arquivo, conteudo);
  }
  gravar(script, fs.readFileSync(path.join(__dirname, "instalar.js")));
  gravar(path.join(repo, "skills", "uma", "SKILL.md"), "skill um");
  gravar(path.join(repo, "skills", "uma", "docs", "exemplo.md"), "exemplo");
  gravar(path.join(repo, "skills", "outra", "SKILL.md"), "skill dois");
  gravar(path.join(repo, "agents", "revisor.md"), "agente original");
  gravar(path.join(repo, "rules", "geral.md"), "regra original");
  fs.mkdirSync(projeto);
  fs.mkdirSync(home);
  function rodar(...args) {
    const res = spawnSync(process.execPath, [script, ...args], {
      cwd: projeto,
      encoding: "utf8",
      env: { ...process.env, HOME: home, USERPROFILE: home },
    });
    if (res.error) throw res.error;
    return res;
  }
  const item = (arquivo) => path.join(destino, arquivo);
  return {
    projeto, home, destino, rodar, gravar,
    tem: (arquivo) => fs.existsSync(item(arquivo)),
    ler: (arquivo) => fs.readFileSync(item(arquivo), "utf8"),
  };
}

function ok(res) {
  assert.equal(res.status, 0, res.stderr);
}

test("--listar não escreve e tem prioridade sobre instalação", (t) => {
  const c = cenario(t);
  const res = c.rodar("--projeto", "--listar", "--tudo", "--agentes", "--regras");
  ok(res);
  assert.match(res.stdout, /uma/);
  assert.equal(fs.existsSync(c.destino), false);
});

test("selecionar uma skill instala só ela, incluindo seus arquivos anexos", (t) => {
  const c = cenario(t);
  ok(c.rodar("--projeto", "uma"));
  assert.equal(c.ler("skills/uma/SKILL.md"), "skill um");
  assert.equal(c.ler("skills/uma/docs/exemplo.md"), "exemplo");
  for (const arquivo of ["skills/outra", "agents", "rules"]) assert.equal(c.tem(arquivo), false);
});

test("--tudo seleciona todas as skills sem agentes ou regras implícitos", (t) => {
  const c = cenario(t);
  ok(c.rodar("--projeto", "--tudo"));
  assert.equal(c.ler("skills/uma/SKILL.md"), "skill um");
  assert.equal(c.ler("skills/outra/SKILL.md"), "skill dois");
  for (const arquivo of ["agents", "rules"]) assert.equal(c.tem(arquivo), false);
});

test("--agentes funciona sozinho", (t) => {
  const c = cenario(t);
  ok(c.rodar("--projeto", "--agentes"));
  assert.equal(c.ler("agents/revisor.md"), "agente original");
  for (const arquivo of ["skills", "rules"]) assert.equal(c.tem(arquivo), false);
});

test("--regras funciona sozinho", (t) => {
  const c = cenario(t);
  ok(c.rodar("--projeto", "--regras"));
  assert.equal(c.ler("rules/geral.md"), "regra original");
  for (const arquivo of ["skills", "agents"]) assert.equal(c.tem(arquivo), false);
});

test("a instalação padrão preserva itens existentes e instala os restantes", (t) => {
  const c = cenario(t);
  const arquivos = ["skills/uma/SKILL.md", "agents/revisor.md", "rules/geral.md"];
  for (const rel of arquivos) c.gravar(path.join(c.destino, rel), "customizado");
  const res = c.rodar("--projeto", "--tudo", "--agentes", "--regras");
  ok(res);
  for (const rel of arquivos) assert.equal(c.ler(rel), "customizado");
  assert.equal(c.tem("skills/uma/docs/exemplo.md"), false);
  assert.equal(c.ler("skills/outra/SKILL.md"), "skill dois");
  assert.match(res.stdout, /1 instalado\(s\), 3 preservado\(s\)/);
});

test("--sobrescrever atualiza apenas o que foi selecionado", (t) => {
  const c = cenario(t);
  c.gravar(path.join(c.destino, "skills/uma/SKILL.md"), "customizado");
  c.gravar(path.join(c.destino, "agents/revisor.md"), "customizado");
  c.gravar(path.join(c.destino, "rules/geral.md"), "customizado");
  ok(c.rodar("--projeto", "uma", "--agentes", "--sobrescrever"));
  assert.equal(c.ler("skills/uma/SKILL.md"), "skill um");
  assert.equal(c.ler("agents/revisor.md"), "agente original");
  assert.equal(c.ler("rules/geral.md"), "customizado");
});

test("opções e skills inválidas falham sem escrever, mesmo com seleção válida", (t) => {
  const c = cenario(t);
  assert.equal(c.rodar("--projeto", "uma", "--agentess").status, 1);
  assert.equal(c.rodar("--projeto", "uma", "inexistente", "--agentes").status, 1);
  assert.equal(fs.existsSync(c.destino), false);
});

test("sem --projeto usa a pasta pessoal", (t) => {
  const c = cenario(t);
  ok(c.rodar("uma"));
  assert.equal(fs.existsSync(c.destino), false);
  assert.equal(fs.readFileSync(path.join(c.home, ".claude/skills/uma/SKILL.md"), "utf8"), "skill um");
});
