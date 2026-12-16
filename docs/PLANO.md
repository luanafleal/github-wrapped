# PLANO.md — GitHub Wrapped

## 1. Contexto do projeto

Desenvolver uma aplicação web chamada **GitHub Wrapped**, que gera uma retrospectiva visual da atividade pública de um usuário do GitHub, apresentando suas estatísticas em telas no estilo Stories.

Cada retrospectiva deverá ser armazenada em um banco de dados na nuvem e disponibilizada por meio de um link público para compartilhamento.

### Objetivo principal

Construir uma aplicação funcional utilizando Next.js 16 e aplicar os 10 recursos macro estudados na disciplina Programação para Internet II.

Além de concluir os requisitos técnicos, o desenvolvimento deve servir como oportunidade de aprendizado sobre o Next.js, TypeScript, integração com APIs externas e persistência de dados.

## 2. Tecnologias obrigatórias

| Camada | Tecnologia |
|---|---|
| Framework | Next.js 16 |
| Arquitetura | App Router |
| Linguagem | TypeScript |
| Banco de dados | Supabase (PostgreSQL) |
| API externa | GitHub REST API |
| Estilização | CSS Modules ou Tailwind CSS |
| Hospedagem | Vercel |
| Versionamento | Git e GitHub |

### Regras de segurança

- Utilizar variáveis de ambiente para armazenar credenciais.
- `GITHUB_TOKEN` e `SUPABASE_SECRET_KEY` devem permanecer exclusivamente no servidor.
- Nunca utilizar o prefixo `NEXT_PUBLIC_` nessas chaves.
- Não realizar consultas ao banco diretamente pelos Client Components.
- Não criar um backend separado: o próprio Next.js será responsável pelas operações de servidor.

## 3. Diretrizes de trabalho com o agente de IA

O agente deverá atuar como um **par de programação e tutor**, não apenas como gerador de código.

As seguintes regras devem ser respeitadas durante todo o desenvolvimento:

1. Implementar somente uma etapa por vez.
2. Antes de modificar arquivos, explicar o que será feito e quais conceitos serão utilizados.
3. Não implementar funcionalidades de etapas futuras sem autorização.
4. Priorizar soluções simples, legíveis e compatíveis com o Next.js 16.
5. Consultar a documentação oficial da versão instalada do Next.js.
6. Não instalar bibliotecas desnecessárias.
7. Não substituir funcionalidades obrigatórias por soluções improvisadas.
8. Não ignorar erros de TypeScript, ESLint ou execução.
9. Explicar a finalidade dos arquivos, funções, componentes e recursos utilizados.
10. Evitar códigos excessivamente complexos ou abstrações desnecessárias.
11. Não entregar blocos grandes de código sem explicar sua função.
12. Ao encontrar um erro, explicar sua causa antes de apresentar a correção.

### Fluxo obrigatório de cada etapa

Cada etapa deverá seguir este processo:

1. **Planejamento:** explicar o que será desenvolvido.
2. **Conceitos:** apresentar os conceitos necessários para compreender a implementação.
3. **Implementação:** desenvolver somente o escopo da etapa atual.
4. **Explicação:** apresentar os arquivos modificados e explicar as principais decisões.
5. **Execução:** orientar como executar e testar.
6. **Validação:** verificar se os requisitos da etapa foram atendidos.
7. **Aprendizado:** registrar no final deste documento o que foi aprendido.
8. **Versionamento:** orientar a criação de um commit com mensagem adequada.

O agente deverá aguardar minha confirmação antes de iniciar a próxima etapa.

**Importante:** não considerar uma etapa concluída apenas porque o código foi gerado. É necessário executar, testar e compreender a implementação.

---

# 4. Plano de desenvolvimento

## ETAPA 01 — Preparação do ambiente e criação do projeto

### Objetivo
Preparar o ambiente de desenvolvimento e criar a estrutura inicial da aplicação.

### Atividades
- Verificar as versões do Node.js e npm.
- Criar o projeto utilizando `create-next-app`.
- Configurar Next.js 16 com App Router e TypeScript.
- Verificar se Cache Components está habilitado.
- Conhecer a estrutura inicial de diretórios.
- Identificar a finalidade dos arquivos criados automaticamente.
- Executar o projeto localmente.

### Resultado esperado
Aplicação inicial funcionando localmente, sem erros.

### Validação
- [x] Projeto criado corretamente.
- [x] TypeScript funcionando.
- [x] Servidor de desenvolvimento executando.
- [x] Estrutura inicial compreendida.

---

## ETAPA 02 — Estrutura visual e organização das páginas

### Objetivo
Criar a identidade visual e a estrutura básica das páginas da aplicação.

### Atividades
- Definir uma identidade visual para o GitHub Wrapped.
- Criar a página inicial.
- Criar a estrutura visual da capa da retrospectiva.
- Criar os componentes reutilizáveis necessários.
- Organizar os componentes e estilos.
- Preparar a estrutura das telas de retrospectiva.

### Funcionalidades visuais
- Campo para informar o usuário do GitHub.
- Botão Gerar Wrapped.
- Seção de Wrappeds populares.
- Capa com avatar, nome e ano.
- Estrutura inicial do player de Stories.

### Resultado esperado
Interface inicial navegável, mesmo que ainda utilize dados fictícios.

### Validação
- [x] Página inicial criada.
- [x] Componentes organizados.
- [x] Estilização funcionando.
- [x] Interface responsiva.

---

## ETAPA 03 — Sistema de Roteamento (Recurso 1)

### Objetivo
Implementar o sistema de rotas utilizando o App Router.

### Atividades
Criar as seguintes rotas:

- `/` — Página inicial.
- `/ranking` — Ranking de retrospectivas.
- `/[usuario]` — Capa da retrospectiva.
- `/[usuario]/[tela]` — Telas individuais da retrospectiva.
- `/[usuario]/compartilhar` — Página de compartilhamento.

Implementar também:

- Um Route Group para organizar as páginas.
- Uma Intercepting Route para abrir o compartilhamento em formato de modal.
- A navegação entre as páginas.

### Resultado esperado
Todas as rotas devem funcionar de acordo com a estrutura planejada.

### Validação
- [x] Rotas estáticas.
- [x] Rotas dinâmicas.
- [x] Route Group.
- [x] Intercepting Route.
- [x] Modal de compartilhamento.

### Registro da implementação

- Criadas as rotas estáticas `/` em `app/(main)/page.tsx` e `/ranking` em `app/(main)/ranking/page.tsx`.
- Criada a rota dinâmica da capa em `app/(wrapped)/[usuario]/page.tsx` e das histórias em `app/(wrapped)/[usuario]/[tela]/page.tsx`.
- Criada a página completa de compartilhamento em `app/(wrapped)/[usuario]/compartilhar/page.tsx`.
- Criado o Route Group `(main)` para páginas públicas e `(wrapped)` para a retrospectiva.
- Criado o slot `@modal` em `app/(wrapped)/[usuario]/layout.tsx`, com fallback `null` em `@modal/default.tsx`.
- Criada a Intercepting Route `(.)compartilhar` para apresentar o compartilhamento como modal.
- `params` foram tratados como Promise nas páginas Server Component do Next.js 16.
- `generateStaticParams` foi usado para os usuários mocks conhecidos.
- `Link` foi usado em navegação declarativa e `useRouter` no formulário e no fechamento do modal.
- Dados mocks centralizados em `lib/mock-data.ts`; usuários desconhecidos recebem dados neutros de demonstração.
- Arquivos principais envolvidos: páginas em `app/(main)` e `app/(wrapped)`, `components/ui/modal.tsx`, `components/wrapped/share-dialog.tsx`, `lib/mock-data.ts`, `lib/routes.ts`, `README.md` e `app/globals.css`.

---

## ETAPA 04 — Sistema de Layouts (Recurso 2)

### Objetivo
Organizar os layouts e compreender como eles funcionam no Next.js.

### Atividades
- Configurar o layout raiz.
- Definir `metadata`.
- Configurar fontes com `next/font`.
- Criar o layout do player de Stories.
- Implementar a persistência do player entre as telas.
- Garantir que a barra de progresso não seja remontada durante a navegação entre Stories.

### Resultado esperado
Layouts organizados e player persistente durante a navegação.

### Validação
- [x] Layout raiz.
- [x] Metadata.
- [x] Next Font.
- [x] Layout do player.
- [x] Barra de progresso persistente.

### Registro da implementação

- O layout raiz mantém as fontes Geist/Geist Mono com `next/font`, define `lang="pt-BR"` e organiza `Metadata` com título padrão e template.
- O shell compartilhado fica no layout de `[usuario]`, ancestral comum às telas. Um Client Component usa `useSelectedLayoutSegment` para exibi-lo apenas nas rotas de Stories; o modal continua no slot paralelo.
- A primeira validação mostrou que o layout dentro do segmento dinâmico `[tela]` criava uma instância por valor de rota sob Cache Components. A barra foi movida ao shell comum: `useParams` atualiza a tela ativa sem trocar o nó DOM.
- O layout de `[tela]` envolve o conteúdo de cada história; a página continua responsável por validar os parâmetros e renderizar o `StoryPlayer`. `Suspense` protege a navegação e o progresso nos pontos que dependem de URL.
- `npm run lint`, `npx tsc --noEmit` e `npm run build` passaram. No navegador, percorri as telas 1–5 e confirmei o mesmo nó da barra, uma instância visível e 1–5 segmentos ativos. Capa, modal/página de compartilhamento e preview da Home foram conferidos; viewports 1440, 390 e 320 px não tiveram overflow horizontal.

---

## ETAPA 05 — Sistema de Navegação (Recurso 3)

### Objetivo
Implementar a navegação entre as telas da aplicação.

### Atividades
- Utilizar `Link` para navegação entre as páginas.
- Utilizar `useRouter` para controlar a navegação do player.
- Implementar avanço automático entre Stories.
- Implementar avanço por clique.
- Implementar navegação pelas setas do teclado.
- Implementar retorno à tela anterior.

### Resultado esperado
Player de Stories funcional e com navegação intuitiva.

### Validação
- [x] Navegação com Link.
- [x] Uso de useRouter.
- [x] Avanço automático.
- [x] Navegação por teclado.
- [x] Navegação manual.

### Registro da implementação

- Os links laterais continuam usando `Link` com destinos calculados na página por `lib/routes.ts`; a tela 1 retorna à capa e a tela 5 segue para o compartilhamento.
- `useRouter` controla o avanço automático após 8 segundos e a navegação por `ArrowLeft` e `ArrowRight`. O timer e o listener são criados no `useEffect` e limpos no cleanup ao mudar de tela ou desmontar o player.
- A navegação manual cancela o timer vigente; uma proteção impede que timer, link ou teclado iniciem navegações concorrentes. Teclas modificadas e campos editáveis são ignorados; o player também não captura teclado enquanto o modal de compartilhamento está aberto.
- A URL permanece como fonte da tela atual. `StoryProgress` continua no shell persistente e sincronizado por `useParams`; a preview da Home não inicia timer.
- A principal dificuldade foi coordenar o timer com transições manuais e o modal sem duplicar navegação ou listener. A comparação da rota atual, a limpeza do efeito e o cancelamento explícito do timer mantêm uma única navegação ativa por tela.
- Foi compreendida a diferença entre navegação declarativa com `Link` e navegação imperativa com `useRouter`, assim como o papel do cleanup para controlar recursos associados ao ciclo de vida da rota.
- Lint, build e verificações no navegador passaram. Links, teclado, timer, URL, progresso e viewports desktop/mobile foram conferidos.

---

## ETAPA 06 — Loading e Streaming (Recurso 4)

### Objetivo
Implementar estados de carregamento e renderização progressiva.

### Atividades
- Criar `loading.tsx` nas telas da retrospectiva.
- Implementar pelo menos dois componentes `Suspense` independentes.
- Aplicar Suspense na Home ou no Ranking.
- Criar estados visuais de carregamento.

### Resultado esperado
A aplicação deve apresentar estados de carregamento adequados enquanto os dados são obtidos.

### Validação
- [ ] loading.tsx implementado.
- [ ] Primeiro Suspense implementado.
- [ ] Segundo Suspense implementado.
- [ ] Estados de carregamento testados.

---

## ETAPA 07 — Tratamento de Erros (Recurso 5)

### Objetivo
Implementar tratamento adequado para situações inesperadas.

### Atividades
- Criar `not-found.tsx` personalizado.
- Utilizar `notFound()` quando o usuário do GitHub não existir.
- Criar `error.tsx`.
- Implementar botão Tentar de novo.
- Tratar falhas na comunicação com a API do GitHub.
- Tratar limites de requisições da API.

### Resultado esperado
A aplicação deverá apresentar mensagens adequadas para erros e situações de dados inexistentes.

### Validação
- [ ] Página 404 personalizada.
- [ ] notFound() implementado.
- [ ] error.tsx implementado.
- [ ] Botão Tentar de novo.
- [ ] Tratamento de falhas da API.

---

## ETAPA 08 — Server Components (Recurso 6)

### Objetivo
Compreender e aplicar a separação entre Server Components e Client Components.

### Atividades
- Manter as buscas de dados em Server Components.
- Utilizar `'use client'` somente onde houver necessidade de interação.
- Implementar o player como Client Component.
- Implementar as reações como Client Component.
- Implementar o formulário como Client Component.
- Evitar transformar componentes inteiros em Client Components sem necessidade.

### Resultado esperado
Aplicação utilizando corretamente a arquitetura de componentes do Next.js.

### Validação
- [ ] Buscas realizadas no servidor.
- [ ] Player interativo.
- [ ] Reações interativas.
- [ ] Formulário interativo.
- [ ] Segredos não expostos ao navegador.

---

## ETAPA 09 — Integração e Busca de Dados (Recurso 7)

### Objetivo
Integrar a aplicação à API REST do GitHub e preparar as funções de acesso aos dados.

### Atividades

Criar `lib/github.ts` com funções responsáveis pelas consultas à API.

Utilizar os seguintes endpoints:

- `GET /users/{usuario}` — Dados do perfil, avatar, seguidores e repositórios públicos.
- `GET /users/{usuario}/repos?per_page=100` — Repositórios, linguagens principais e estrelas.
- `GET /users/{usuario}/events/public?per_page=100` — Atividade pública recente.

Criar também:

- `lib/metrics.ts` — Cálculo das métricas da retrospectiva.
- `lib/supabase.ts` — Cliente do Supabase no servidor.

### Métricas necessárias

**Números do ano**
- Quantidade de repositórios públicos.
- Quantidade de seguidores.
- Total de estrelas recebidas.

**Linguagens**
- Identificar as cinco linguagens mais utilizadas.
- Considerar a linguagem principal de cada repositório.

**Repositório destaque**
- Identificar o repositório com maior quantidade de estrelas.
- Exibir nome, descrição e link.

**Ritmo**
- Identificar o dia da semana com maior atividade.
- Identificar a faixa de horário com maior atividade.
- Informar que os dados representam somente os últimos 30 dias disponibilizados pela API, limitados a 300 eventos.

**Resumo**
- Reunir os principais destaques da retrospectiva.

### Resultado esperado
Dados reais do GitHub sendo consultados e transformados em métricas.

### Validação
- [ ] API do GitHub integrada.
- [ ] Perfil consultado.
- [ ] Repositórios consultados.
- [ ] Eventos consultados.
- [ ] Métricas calculadas.
- [ ] Supabase configurado.
- [ ] Variáveis de ambiente protegidas.

---

## ETAPA 10 — Sistema de Cache (Recurso 8)

### Objetivo
Implementar o sistema de cache do Next.js 16.

### Atividades
- Utilizar `'use cache'` nas funções de consulta ao GitHub.
- Configurar `cacheLife`.
- Utilizar `cacheTag`.
- Implementar cache nas consultas do ranking.
- Criar uma identificação de cache para cada Wrapped.
- Preparar a atualização do cache quando os dados forem modificados.

### Resultado esperado
Reduzir consultas desnecessárias à API do GitHub e melhorar o desempenho da aplicação.

### Validação
- [ ] `'use cache'` implementado.
- [ ] `cacheLife` configurado.
- [ ] `cacheTag` implementado.
- [ ] Cache do ranking.
- [ ] Estratégia de atualização testada.

---

## ETAPA 11 — Server Actions (Recurso 9)

### Objetivo
Implementar as operações de criação e interação com as retrospectivas.

### Atividades

**Ação gerarWrapped**
- Receber o nome de usuário.
- Validar os dados recebidos.
- Consultar a API do GitHub.
- Calcular as métricas.
- Salvar os dados no Supabase.
- Redirecionar para a retrospectiva gerada.

**Ação reagir**
- Permitir reações de visitantes.
- Implementar as opções fogo, palmas e uau.
- Salvar as reações no banco.
- Utilizar `useActionState`.
- Apresentar estado de carregamento durante a operação.
- Atualizar o cache utilizando `updateTag`.

**Atualizar Wrapped**
- Buscar novamente os dados do GitHub.
- Recalcular as métricas.
- Atualizar o registro no banco.
- Atualizar o cache.

### Resultado esperado
Operações de criação, atualização e reação funcionando por meio de Server Actions.

### Validação
- [ ] gerarWrapped implementada.
- [ ] Validação de entrada.
- [ ] Persistência no banco.
- [ ] reagir implementada.
- [ ] useActionState implementado.
- [ ] Estado pendente.
- [ ] updateTag implementado.
- [ ] Atualização da retrospectiva.

---

## ETAPA 12 — API Routes (Recurso 10)

### Objetivo
Criar endpoints próprios para disponibilizar os dados armazenados.

### Atividades

**GET `/api/wrapped/[usuario]`**
- Buscar o Wrapped no banco.
- Retornar os dados em JSON.
- Retornar status 404 quando não existir.

**POST `/api/wrapped/[usuario]/view`**
- Identificar a retrospectiva.
- Registrar uma visualização.
- Incrementar o contador de visualizações.
- Utilizar a função `increment_views` do banco para evitar condições de corrida.

### Resultado esperado
Endpoints funcionando e disponibilizando os dados corretamente.

### Validação
- [ ] GET implementado.
- [ ] Retorno JSON.
- [ ] Resposta 404.
- [ ] POST implementado.
- [ ] Registro de visualizações.
- [ ] Contador funcionando.

---

## ETAPA 13 — Banco de dados e persistência

### Objetivo
Consolidar a estrutura do banco de dados no Supabase.

### Estrutura necessária

**Tabela `wrapped`**

- `id`
- `username`
- `year`
- `data`
- `views`
- `created_at`
- `updated_at`

Deve existir uma restrição de unicidade para a combinação de usuário e ano.

**Tabela `reactions`**

- `id`
- `wrapped_id`
- `kind`
- `created_at`

Tipos de reação permitidos:
- fogo
- palmas
- uau

### Atividades
- Criar as tabelas no Supabase.
- Configurar os relacionamentos.
- Configurar Row Level Security (RLS).
- Configurar políticas de leitura pública.
- Restringir operações de escrita ao servidor.
- Criar a função de incremento de visualizações.
- Salvar o script final em `supabase/schema.sql`.

### Resultado esperado
Banco de dados funcionando e integrado à aplicação.

### Validação
- [ ] Tabela wrapped.
- [ ] Tabela reactions.
- [ ] Relacionamento entre tabelas.
- [ ] RLS habilitado.
- [ ] Políticas configuradas.
- [ ] Função increment_views.
- [ ] Script SQL versionado.

---

## ETAPA 14 — Implementação das funcionalidades completas

### Objetivo
Conectar todas as partes da aplicação e finalizar as funcionalidades exigidas.

### Funcionalidades

**Home**
- Campo para digitar usuário.
- Botão Gerar Wrapped.
- Lista dos Wrappeds mais vistos.

**Capa**
- Avatar.
- Nome do usuário.
- Ano da retrospectiva.
- Botão Começar.

**Stories**

1. Números do ano.
2. Linguagens.
3. Repositório destaque.
4. Ritmo.
5. Resumo.

**Player**
- Barra de progresso.
- Avanço automático.
- Navegação por clique.
- Navegação pelo teclado.

**Reações**
- Fogo.
- Palmas.
- Uau.
- Contagem das reações.

**Atualização**
- Botão para atualizar os dados.
- Nova consulta à API.
- Atualização no banco e no cache.

**Ranking**
- Wrappeds mais visualizados.
- Wrappeds mais reagidos.

### Resultado esperado
Aplicação com todas as funcionalidades obrigatórias implementadas e integradas.

---

## ETAPA 15 — Testes e correções

### Objetivo
Verificar o funcionamento completo da aplicação.

### Cenários de teste

- Consultar um usuário válido do GitHub.
- Consultar um usuário inexistente.
- Gerar uma retrospectiva.
- Acessar uma retrospectiva salva.
- Navegar entre as cinco telas.
- Testar o avanço automático.
- Testar as setas do teclado.
- Registrar reações.
- Atualizar uma retrospectiva.
- Consultar o ranking.
- Registrar visualizações.
- Verificar os dados persistidos no Supabase.
- Testar o tratamento de erros.
- Verificar o comportamento do cache.
- Verificar se as credenciais não estão expostas.

### Resultado esperado
Aplicação funcionando sem erros que comprometam os requisitos da atividade.

---

## ETAPA 16 — Publicação na Vercel

### Objetivo
Disponibilizar a aplicação publicamente.

### Atividades
- Preparar o repositório público no GitHub.
- Conectar o repositório à Vercel.
- Configurar as variáveis de ambiente.
- Configurar a integração com o Supabase.
- Realizar o deploy.
- Testar a aplicação publicada.
- Verificar se o banco funciona no ambiente de produção.

### Resultado esperado
Aplicação publicada com URL pública e funcionamento adequado.

---

## ETAPA 17 — Documentação e entrega

### Objetivo
Organizar os materiais exigidos para a entrega da atividade.

### README.md

Deve conter:

- Descrição do projeto.
- Tecnologias utilizadas.
- Como executar localmente.
- Variáveis de ambiente necessárias.
- Como configurar o banco.
- Link da aplicação publicada.
- Tabela relacionando os 10 recursos do Next.js aos arquivos correspondentes.

### Vídeo de apresentação

Produzir um vídeo narrado com:

1. Primeira impressão sobre o Next.js.
2. Pontos positivos encontrados.
3. Pontos negativos e dificuldades.
4. Comparação com React e outras tecnologias conhecidas.
5. Veredito sobre quando escolheria ou não o Next.js.

O vídeo deve apresentar uma avaliação crítica baseada na experiência real de desenvolvimento.

### Checklist final

- [ ] Repositório público no GitHub.
- [ ] Código-fonte atualizado.
- [ ] `PLANO.md` atualizado.
- [ ] `supabase/schema.sql` incluído.
- [ ] README.md completo.
- [ ] Aplicação publicada na Vercel.
- [ ] Vídeo publicado no YouTube.
- [ ] Links preparados para envio no Google Classroom.

---

# 5. Registro de aprendizagem

Ao concluir cada etapa, atualizar esta seção com um pequeno registro.

O registro deve responder:

- O que foi desenvolvido?
- Qual recurso do Next.js foi utilizado?
- Como esse recurso funciona?
- Qual foi a principal dificuldade?
- O que consegui compreender?

| Etapa | Recurso / assunto | Aprendizado | Status |
|---|---|---|---|
| 01 | Preparação do ambiente | Node.js v22.23.2 e npm 12.0.2 verificados; scaffold Next.js 16.5.1 com App Router e TypeScript estrito. `app/page.tsx` define a rota inicial, `app/layout.tsx` envolve as páginas e `app/globals.css` contém os estilos globais. Cache Components está habilitado. Build, lint e servidor local (HTTP 200) validados. | Concluída |
| 02 | Estrutura visual | Home com identidade visual própria, formulário com feedback local, três Wrappeds populares fictícios, capa e preview de Story implementados em componentes organizados. A home permanece Server Component; o formulário usa Client Component e estado local. Estilos globais com tokens e media queries. O overflow causado por brilhos decorativos foi identificado e corrigido; interface conferida em 320, 390, 768 e 1440 px, sem overflow horizontal. Lint, build, TypeScript e servidor local validados. Compreendi a separação entre composição estática e interação localizada, além de como efeitos visuais podem afetar a largura do documento. | Concluída |
| 03 | Roteamento | Route Groups organizaram `/` e `/ranking` sem alterar URLs; segmentos dinâmicos renderizaram capa e telas; `generateStaticParams` pré-prerenderizou mocks conhecidos; `params` foi recebido como Promise no Next.js 16; `(.)compartilhar` e `@modal` separaram modal interceptado de página completa; `Link` e `useRouter` conectaram navegação, formulário e fechamento. | Concluída |
| 04 | Layouts | Configurei metadata e Geist/Geist Mono no layout raiz. O shell persistente fica no layout comum de `[usuario]`; `useSelectedLayoutSegment` o limita às rotas de Stories e `StoryProgress` usa `useParams` para atualizar a etapa. A validação revelou que o layout dentro de `[tela]` ganhava uma instância por rota com Cache Components, então movi a persistência ao ancestral comum. `Suspense` protege os dados de URL, e a Home mantém um indicador estático no preview. Navegação 1–5 confirmou o mesmo nó DOM e segmentos ativos; capa/compartilhamento, viewports 1440/390/320 px, lint, TypeScript e build passaram. | Concluída |
| 05 | Navegação | A preencher | Pendente |
| 06 | Loading e Streaming | A preencher | Pendente |
| 07 | Tratamento de erros | A preencher | Pendente |
| 08 | Server Components | A preencher | Pendente |
| 09 | Busca de dados | A preencher | Pendente |
| 10 | Cache | A preencher | Pendente |
| 11 | Server Actions | A preencher | Pendente |
| 12 | API Routes | A preencher | Pendente |
| 13 | Banco de dados | A preencher | Pendente |
| 14 | Integração das funcionalidades | A preencher | Pendente |
| 15 | Testes | A preencher | Pendente |
| 16 | Deploy | A preencher | Pendente |
| 17 | Documentação e entrega | A preencher | Pendente |

# 6. Instrução inicial para o agente de IA

Antes de começar a desenvolver, leia integralmente o enunciado original da atividade e este arquivo `PLANO.md`.

Sua primeira tarefa NÃO é escrever código.

Você deverá:

1. Analisar os requisitos da atividade.
2. Analisar este plano de desenvolvimento.
3. Verificar se existe alguma inconsistência ou requisito obrigatório não contemplado.
4. Apresentar a organização inicial do projeto.
5. Explicar como será conduzido o desenvolvimento.
6. Identificar as decisões técnicas que precisam ser tomadas antes da implementação.

Não comece a próxima etapa sem minha autorização.

Durante todo o projeto, siga o princípio:

**Primeiro compreender, depois implementar, testar e somente então avançar.**

O objetivo não é apenas entregar uma aplicação funcionando, mas desenvolver a capacidade de compreender e explicar o código produzido.