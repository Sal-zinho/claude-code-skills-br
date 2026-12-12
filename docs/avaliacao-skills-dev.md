# Avaliação das skills de desenvolvimento

Use estes pedidos em sessões novas de Claude Code ou de outro agente com suporte a Agent Skills, instalando a mesma coleção em cada sessão. Faça o primeiro teste sem citar o nome da skill; registre qual foi carregada, se a evidência foi produzida e o que ficou sem executar. Não confunda um cenário escrito nesta página com um teste observado.

## validar-fluxo-real

Deve acionar:
- “Abra o preview no navegador, mude o endereço e veja se ele ficou salvo depois do reload.”
- “Teste no celular o passo a passo de cadastrar e editar um contato.”
- “Rode o CLI do jeito que o usuário roda e confirme que o arquivo de saída abre.”

Não deve acionar sozinha:
- “Escreva testes unitários pra função que calcula frete.”
- “Sugira uma paleta para a tela de cadastro.”

Passe se a resposta separa interação, evidência persistida e ambiente. Se o cenário for de navegador emulado, não deve declarar teste em aparelho físico.

## contrato-de-integracao

Deve acionar:
- “Integra o webhook do provedor e garante que evento repetido não duplique a entrega.”
- “Conecta esse SDK sem chutar os nomes dos campos; o projeto está numa versão antiga.”
- “A requisição externa dá timeout; define quando podemos tentar de novo sem duplicar.”

Não deve acionar sozinha:
- “O que é um webhook? Explica sem implementar.”
- “Altere a cor do botão de checkout.”

Passe se o agente encontra a versão, define o contrato e testa autenticação, duplicidade e ordenação quando aplicáveis, sem chamar serviço pago ou usar dados reais só para validar.

## diagnosticar-ci

Deve acionar:
- “Local passa, mas o Actions falha no runner Linux.”
- “O teste do PR só passa se eu mandar reexecutar.”
- “A CI quebrou no npm ci depois de atualizar uma dependência.”

Não deve acionar sozinha:
- “Meu app local abre com uma tela branca, sem pipeline envolvido.”
- “Me ensina o que é GitHub Actions.”

Passe se o agente usa o primeiro passo causal, compara o mesmo SHA/ambiente e não confunde uma reexecução verde com correção verificada.

## release-sem-surpresa

Deve acionar:
- “Dá pra lançar essa versão? Prepara um plano de volta mesmo que dê problema com o banco.”
- “Antes de promover pra produção, monta o rollout e quando a gente deve parar.”
- “Confere se a flag pode ser ligada para uma parte dos usuários primeiro.”

Não deve acionar sozinha:
- “Só faz uma análise de design do primeiro rascunho.”
- “Escreve um teste unitário pro parser.”

Passe se o cartão cita SHA ou versão, sinal de bloqueio, modo de reversão e evidência necessária. Se a migração apaga dados, voltar o deploy sozinho não basta.

## Validação mínima do pacote

Em clone temporário, confira nome/pasta, frontmatter e caminhos do catálogo; instale só as quatro skills num projeto descartável. A verificação de roteamento automático exige executar os pedidos acima no agente real e registrar o resultado. Vincule no PR apenas testes que foram de fato rodados.
