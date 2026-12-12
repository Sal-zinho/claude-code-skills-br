# Claude Code Skills BR

Skills, agents and hooks for [Claude Code](https://claude.com/claude-code), written in Brazilian Portuguese and built for how people actually ship software in Brazil: WhatsApp bots, Pix payments, online stores, deploys, Supabase, TikTok video and the rest of the daily grind.

The skills ecosystem is almost entirely in English. This repo exists to change that, with original, tested content that the community can contribute to.

[Versão em português](README.md)

## Install

Use the manual installer to select what to install:

```bash
git clone https://github.com/Sal-zinho/claude-code-skills-br.git
cd claude-code-skills-br
node scripts/instalar.js --listar
node scripts/instalar.js whatsapp-baileys-bot
node scripts/instalar.js --regras
node scripts/instalar.js --tudo --agentes --regras
```

`--tudo` selects all skills. Agents and rules are opt-in with `--agentes` and `--regras`, which can also be used on their own. `--projeto` uses `./.claude` instead of `~/.claude`. The installer skips existing skills, agents, and rules unless you pass `--sobrescrever`. Hook examples live in [`hooks/`](hooks/README.md).

## Catalog

Skills: WhatsApp bot with Baileys, Pix checkout, Brazilian online store, Supabase RLS, Vercel deploy, TikTok video, Windows debugging, commits in pt-BR and READMEs in pt-BR.

Agents: code reviewer and security reviewer, both in Portuguese.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). There is a [skill template](templates/SKILL.template.md) ready to copy, and issues labeled `good first issue` are the best place to start.

## License

[MIT](LICENSE).
