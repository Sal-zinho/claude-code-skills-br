---
name: deploy-vercel
description: Publica site ou app na Vercel e resolve problema de deploy, variável de ambiente, domínio, função serverless e cron. Use quando o usuário pedir deploy, site fora do ar ou erro depois de publicar.
license: MIT
---

# Deploy na Vercel sem armadilha

Site no ar, variáveis certas no ambiente certo, e verificação clicando no site de verdade, não só olhando o status do deploy.

## Passo a passo

1. Antes de publicar, rode o build local. Erro de build na Vercel com log cortado custa mais tempo que o mesmo erro no seu terminal.
2. Variáveis de ambiente: cadastre no painel ou CLI, separando produção e preview quando os valores diferem. Depois de criar ou mudar variável, faça redeploy: variável nova não entra em deploy antigo.
3. Segredo só em variável de servidor. Variável com prefixo público (como `NEXT_PUBLIC_` ou `VITE_`) vai para o navegador de todo visitante. Chave de API, token e `service_role` nunca levam esse prefixo.
4. Domínio próprio: aponte o DNS como o painel pede, espere propagar e confira o certificado. Domínio congelado ou expirado no registro derruba o site inteiro sem erro nenhum no código; confira o registro antes de depurar a aplicação.
5. Depois do deploy, abra o site publicado e clique no fluxo principal: página inicial, uma página interna, um formulário ou checkout. Deploy verde com rota quebrada é comum quando o roteamento muda.

## Limites do plano Hobby que pegam de surpresa

- Cron no Hobby roda no máximo uma vez por dia. Precisa de checagem a cada minutos? Use um agendador externo chamando sua rota, ou outro serviço.
- Funções serverless têm limite de duração e de tamanho de resposta. Processo longo não mora em função; quebre em etapas ou mova para um worker.
- Número de funções por projeto é limitado. Um roteador único com parâmetro de rota (`/api/app?r=acao`) economiza função quando o projeto cresce.
- Proteção de deployment pode deixar o site pedindo login para visitante. Se o site é público, confira essa configuração depois de criar o projeto.

## Armadilhas

- **"Funciona local, quebra publicado."** Quase sempre é variável faltando, variável só em preview, ou arquivo que não foi para o git. Compare os ambientes antes de mexer no código.
- **Cache servindo versão antiga.** Depois de publicar correção, teste com recarregamento forçado e, se possível, em aba anônima ou outro aparelho. Usuário relatando bug já corrigido costuma ser cache.
- **Log é a fonte da verdade.** Função falhando em produção: abra o log da função no painel e leia o erro real antes de chutar causa.

## Checklist final

- [ ] Build local passa e deploy concluiu
- [ ] Variáveis conferidas em produção, sem segredo com prefixo público
- [ ] Site aberto e fluxo principal clicado depois do deploy
- [ ] Domínio e certificado válidos, se houver domínio próprio
