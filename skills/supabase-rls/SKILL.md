---
name: supabase-rls
description: Configura Supabase com Row Level Security sem vazar dados e sem travar o app. Use quando o usuário pedir tabela no Supabase, login, pedidos por usuário, painel admin, ou quando dado não aparece, insert falha em silêncio ou qualquer um consegue ler tudo.
license: MIT
---

# Supabase com RLS do jeito certo

Tabela protegida, dono enxergando só o que é dele, admin enxergando tudo, e nenhum insert morrendo em silêncio.

## Regras que não se negocia

- RLS ativo em toda tabela com dado de usuário. Tabela sem RLS e com chave pública é banco aberto para a internet.
- A chave `service_role` nunca vai para o navegador, nunca para o repositório, nunca para o chat. Ela ignora o RLS inteiro. Só existe em variável de ambiente do servidor.
- A chave pública (`anon` ou publishable) pode ir para o front, porque quem protege é o RLS, não o segredo da chave.

## Passo a passo

1. Crie a tabela já pensando no dono: coluna `user_id uuid` referenciando `auth.users`, preenchida pelo servidor ou por padrão `auth.uid()`. Sem dono na linha, não há política que salve.
2. Ative o RLS e crie políticas por operação, não uma política genérica para tudo:
   - `select`: dono lê as próprias linhas, `using (auth.uid() = user_id)`.
   - `insert`: dono cria para si, `with check (auth.uid() = user_id)`.
   - `update` e `delete`: idem, e só se o produto realmente precisa.
3. Admin: política separada e explícita, por exemplo checando o e-mail do JWT ou uma tabela de admins. Não libere leitura geral "temporariamente" para o painel funcionar; é assim que vaza.
4. Teste com usuário real, logado, no app de verdade. Testar só no SQL Editor engana: lá você roda como dono do banco e o RLS não se aplica do mesmo jeito.
5. Insert que falha precisa aparecer: capture o erro da chamada e mostre ou registre. Insert silencioso é o bug clássico de "pedido não chegou no servidor" que leva dias para achar.

## Armadilhas

- **Login social sem sincronizar o id.** Quem entra com Google pode não ter o `user_id` salvo no estado local do app. Antes de gravar, pegue o id da sessão atual do Supabase, não de um campo que pode estar vazio. Insert abortado por id vazio, sem erro na tela, é exatamente esse caso.
- **Convidado não grava.** Se a regra é pedido só de usuário logado, deixe isso explícito na interface. Pedido de convidado salvo só no aparelho some na troca de celular e o suporte não tem o que consultar.
- **Política certa, tabela errada.** Conferiu a política mas o dado não aparece? Confira se está olhando o projeto e a tabela certos, e se a linha realmente foi gravada. Tabela vazia e RLS bloqueando parecem iguais pela tela do admin.
- **Atualizar política sem testar os dois lados.** Depois de mexer em RLS, teste como dono, como outro usuário e como admin. Os três.

## Checklist final

- [ ] RLS ativo e políticas por operação criadas
- [ ] `service_role` só no servidor, fora do código e do git
- [ ] Teste real como dono, outro usuário e admin
- [ ] Erro de insert visível, nunca silencioso
