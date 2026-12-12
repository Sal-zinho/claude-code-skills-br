# Claude Code Skills BR

Skills, agents and hooks for [Claude Code](https://claude.com/claude-code), written in Brazilian Portuguese and built for how people actually ship software in Brazil: WhatsApp bots, Pix payments, online stores, deploys, Supabase, TikTok video and the rest of the daily grind.

The skills ecosystem is almost entirely in English. This repo exists to change that, with original, tested content that the community can contribute to.

[Versão em português](README.md)

## Install

Copy a skill folder into your Claude Code skills directory:

```bash
git clone https://github.com/Sal-zinho/claude-code-skills-br.git
cp -r claude-code-skills-br/skills/whatsapp-baileys-bot ~/.claude/skills/
```

Agents go in `~/.claude/agents/`. Hook examples live in [`hooks/`](hooks/README.md).

## Catalog

Skills: WhatsApp bot with Baileys, Pix checkout, Brazilian online store, Supabase RLS, Vercel deploy, TikTok video, Windows debugging, commits in pt-BR and READMEs in pt-BR.

Agents: code reviewer and security reviewer, both in Portuguese.

### Development workflows

- [contrato-de-integracao](skills/contrato-de-integracao/SKILL.md): verify API and webhook contracts and prevent duplicate side effects.
- [diagnosticar-ci](skills/diagnosticar-ci/SKILL.md): isolate the first causal failure in a CI job.
- [release-sem-surpresa](skills/release-sem-surpresa/SKILL.md): define release gates, rollout checks, and rollback.
- [validar-fluxo-real](skills/validar-fluxo-real/SKILL.md): verify an actual user journey and confirm its lasting result.

These four skills are written in Brazilian Portuguese and use the portable [Agent Skills format](https://agentskills.io/specification). See the [evaluation scenarios](docs/avaliacao-skills-dev.md).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). There is a [skill template](templates/SKILL.template.md) ready to copy, and issues labeled `good first issue` are the best place to start.

## License

[MIT](LICENSE).
