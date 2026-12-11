#!/usr/bin/env node
// Hook PreToolUse: barra comandos destrutivos conhecidos antes de rodarem.
// Lê o JSON da chamada no stdin. Para negar, responde o JSON de decisão.
// Para permitir, não imprime nada e sai com código 0, sem aprovar por você.

const padroes = [
  { re: /\brm\s+(-[a-z]*r[a-z]*f|-[a-z]*f[a-z]*r)\s+(\/|~|\$HOME|\*|\.)(\s|$)/i, motivo: "remoção recursiva forçada de raiz, home ou diretório atual" },
  { re: /\bgit\s+push\b[^|;&]*(\s--force\b|\s-f\b)[^|;&]*\b(main|master)\b/i, motivo: "push forçado em branch principal" },
  { re: /\bgit\s+push\b[^|;&]*\b(main|master)\b[^|;&]*(\s--force\b|\s-f\b)/i, motivo: "push forçado em branch principal" },
  { re: /\b(drop\s+(table|database|schema)|truncate\s+table)\b/i, motivo: "comando SQL que apaga estrutura ou dados" },
  { re: /\bmkfs(\.[a-z0-9]+)?\s+\/dev\//i, motivo: "formatação de dispositivo" },
  { re: /\bdd\b[^|;&]*\bof=\/dev\/(sd|nvme|hd)/i, motivo: "escrita direta em disco" },
  { re: /\bformat\s+[a-z]:/i, motivo: "formatação de unidade no Windows" },
  { re: /\b(del|rmdir|rd)\b[^|;&]*\/s[^|;&]*\b[a-z]:\\(\s|$)/i, motivo: "remoção recursiva da raiz de uma unidade" },
  { re: /:\(\)\s*\{\s*:\|:&\s*\}\s*;/, motivo: "fork bomb" },
];

let entrada = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (parte) => (entrada += parte));
process.stdin.on("end", () => {
  let comando = "";
  try {
    const dados = JSON.parse(entrada || "{}");
    comando = (dados.tool_input && dados.tool_input.command) || "";
  } catch {
    process.exit(0);
  }
  for (const { re, motivo } of padroes) {
    if (re.test(comando)) {
      console.log(
        JSON.stringify({
          hookSpecificOutput: {
            hookEventName: "PreToolUse",
            permissionDecision: "deny",
            permissionDecisionReason:
              "Comando barrado pelo hook de proteção: " +
              motivo +
              ". Se for intencional, rode você mesmo no terminal ou ajuste o hook.",
          },
        })
      );
      process.exit(0);
    }
  }
  process.exit(0);
});
