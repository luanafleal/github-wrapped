# SPEC-STEP-3.md - Etapa 03: Sistema de Roteamento

## 1. Objetivo

Detalhar a implementação do **Recurso 1 — Sistema de Roteamento** da aplicação GitHub Wrapped.

Ao final desta etapa, a aplicação deverá possuir rotas públicas estáticas e dinâmicas, navegação entre páginas, um Route Group para organização e uma Intercepting Route que apresenta o compartilhamento como modal em navegação suave.

Esta etapa cria a estrutura de navegação e prepara os dados já existentes para serem exibidos em URLs distintas. Não integra API do GitHub, Supabase, métricas reais ou geração personalizada nesta etapa.

## 2. Relação com o plano

Esta especificação deriva de [PLANO.md](./PLANO.md), especialmente da seção **ETAPA 03 - Sistema de Roteamento (Recurso 1)**.

Recursos desta etapa:

- App Router;
- rotas estáticas;
- rotas dinâmicas;
- Route Group;
- Intercepting Route;
- Parallel Routes;
- navegação com `Link` e `useRouter`;
- páginas renderizadas a partir de dados mockados;
- estados de rota inexistente.

## 3. Estado atual esperado

Antes da implementação, o projeto já deve conter:

- Next.js 16.5.1;
- React 19.3.1;
- App Router;
- TypeScript;
- Tailwind CSS 4;
- Cache Components habilitado;
- a página inicial da Etapa 02;
- componentes da capa e das telas de retrospectiva;
- dados fictícios em `lib/mock-data.ts`;
- o formulário visual que ainda não navega.

## 4. Mapa de rotas

| Rota | Arquivo | Comportamento |
| --- | --- | --- |
| `/` | `app/(main)/page.tsx` | Página inicial com formulário e Wrappeds populares. |
| `/ranking` | `app/(main)/ranking/page.tsx` | Ranking visual dos Wrappeds fictícios. |
| `/[usuario]` | `app/(wrapped)/[usuario]/page.tsx` | Capa da retrospectiva do usuário informado. |
| `/[usuario]/[tela]` | `app/(wrapped)/[usuario]/[tela]/page.tsx` | Tela individual da retrospectiva. |
| `/[usuario]/compartilhar` | `app/(wrapped)/[usuario]/compartilhar/page.tsx` | Página completa de compartilhamento. |
| Qualquer rota não definida | `app/not-found.tsx` | Página 404 personalizada. |

**A rota `/` será implementada exclusivamente em `app/(main)/page.tsx`. Não deverá existir simultaneamente `app/page.tsx`, pois ambos os arquivos definiriam a mesma URL e poderiam causar conflito.**

O número da tela aceita os valores de `1` a `5`. Valores fora desse intervalo devem renderizar `notFound()`.

## 5. Route Group

Criar Route Groups para separar semanticamente as áreas da interface sem alterar a URL.

Estrutura sugerida:

```text
app/
  (main)/
    page.tsx
    ranking/
      page.tsx
  (wrapped)/
    [usuario]/
      layout.tsx
      page.tsx
      @modal/
        default.tsx
        (.)compartilhar/
          page.tsx
      [tela]/
        page.tsx
      compartilhar/
        page.tsx
  layout.tsx
  not-found.tsx
```

Observações:

- `(main)` organiza a página inicial e o ranking.
- `(wrapped)` organiza a capa e as telas da retrospectiva.
- `/` existe somente em `app/(main)/page.tsx`; não criar `app/page.tsx`.
- os nomes entre parênteses não aparecem na URL;
- os grupos não devem produzir URLs duplicadas;
- um Route Group pode compartilhar layout apenas se existir uma necessidade concreta para isso nesta etapa.

## 6. Rotas dinâmicas

### 6.1 Parâmetro `[usuario]`

O parâmetro `usuario` corresponde ao nome informado na URL, sem `@`.

Exemplo:

```text
/lina.codes
/maria-builds
/pedro.dev
```

O valor deve ser:

- lido por meio de `params`, que é uma promessa no Next.js 16;
- decodificado pelo framework;
- usado para localizar os dados mockados;
- normalizado antes da comparação;
- exibido com segurança, sem interpretação como HTML.

Em páginas Server Component:

```tsx
export default async function Page({
  params,
}: PageProps<"/[usuario]">) {
  const { usuario } = await params;
  // validar e buscar dados mockados
}
```

Nas páginas que utilizam componentes Client Component, o parâmetro pode ser recebido como prop ou obtido por `useParams`.

### 6.2 Dados conhecidos

Inicialmente, os usuários conhecidos são:

- `lina.codes`;
- `maria-builds`;
- `pedro.dev`;
- `bia.codes`.

O `featuredWrapped` representa o usuário `lina.codes`. Os usuários populares vêm de `popularWrappeds`.

Criar no `lib/mock-data.ts` funções tipadas para localizar um usuário, por exemplo:

- `getWrappedByUsername(username: string)`;
- `isKnownUsername(username: string)`;
- `getStoryData(username: string)`.

A estrutura ainda pode usar dados fictícios centralizados. Novas buscas ou arquivos de dados não são necessários nesta etapa.

### 6.3 Usuário não cadastrado

Não é necessário consultar a API do GitHub.

Para um usuário que não exista nos mocks:

- gerar uma resposta visual neutra com o próprio nome informado;
- usar números e métricas fictícias claramente de demonstração;
- ou retornar `notFound()`.

A opção recomendada é usar dados neutros de demonstração, desde que o comportamento seja uniforme e nenhuma tela faça parecer que os dados vieram do GitHub.

O texto pode indicar `Demonstração visual` ou `Dados fictícios`.

## 7. Página `/[usuario]` — capa

Renderizar o componente `WrappedCover` com dados definidos pela rota.

A página deve apresentar:

- link de voltar para `/`;
- identificação do usuário;
- ano;
- avatar ou iniciais;
- resumo fictício;
- link para a primeira tela em `/[usuario]/1`;
- link para `/[usuario]/compartilhar`.

A capa não deve utilizar o player completo nesta etapa.

O endereço deve ser gerado pelo usuário, por exemplo:

```text
/${encodeURIComponent(username)}
```

## 8. Página `/[usuario]/[tela]` — histórias

Criar uma página para cada uma das cinco telas da retrospectiva.

Composição mínima:

1. `01` — contribuições;
2. `02` — repositórios;
3. `03` — linguagens;
4. `04` — consistência e sequência;
5. `05` — encerramento e compartilhamento.

Cada página deve:

- validar `usuario`;
- validar `tela`;
- identificar a tela atual;
- renderizar uma composição visual própria;
- mostrar progresso entre 1 e 5;
- incluir navegação anterior e próxima;
- redirecionar ou oferecer link para a página de compartilhamento na última tela.

Nesta etapa, `useRouter` pode ser utilizado para os controles visuais do player. Controles avançados, como temporizador automático e atalhos de teclado, pertencem à Etapa 05.

Regras de navegação:

- tela `1`: voltar para a capa;
- telas `2` a `4`: avançar e voltar entre `/[usuario]/[tela]`;
- tela `5`: avançar para `/[usuario]/compartilhar`;
- o índice da tela é válido somente quando estiver entre `1` e `5`.

## 9. Página `/ranking`

A página de ranking deve utilizar os dados de `popularWrappeds`.

Requisitos:

- usar pelo menos três cartões;
- apresentar usuário, ano e métricas fictícias;
- transformar cada cartão em um `Link` para `/[usuario]`;
- manter hierarquia visual e responsividade;
- incluir link de retorno à página inicial;
- não calcular ranking a partir de dados reais.

O critério inicial de ordenação pode ser a própria ordem do array. A ordenação por contribuições ou repositórios pode ser definida visualmente nesta etapa, mas não exige persistência.

## 10. Navegação da página inicial

### 10.1 Formulário

O componente `GithubUserForm` passa a navegar quando o usuário informar um nome válido.

Fluxo:

1. prevenir o envio padrão;
2. remover espaços laterais;
3. remover um `@` inicial, se informado;
4. validar se o nome ficou vazio;
5. codificar o valor com `encodeURIComponent`;
6. navegar para `/<usuario>`;
7. manter feedback visual para erro de campo vazio.

Recomendações técnicas:

- utilizar `useRouter` para o botão de geração;
- preferir `router.push` em vez de atribuir `window.location`;
- continuar usando estado local para o campo e o feedback;
- não chamar API nesta etapa.

### 10.2 Cards populares

Os cards existentes devem receber navegação por `Link`.

Cada card:

- aponta para `/username`;
- mantém semântica de link;
- não redireciona com JavaScript manual quando `Link` for suficiente;
- preserva o hover e o foco visual.

### 10.3 Navegação entre páginas

Usar `Link` para destinos previsíveis e `useRouter` para ações de formulário ou controles de navegação condicionais.

Evitar:

- recarregar a página inteira;
- acesso direto a `window.location`;
- links construídos sem codificação do usuário;
- navegação que remonte o layout raiz sem necessidade.

## 11. Intercepting Route e modal de compartilhamento

### 11.1 Objetivo

Ao clicar em compartilhar a partir da capa ou do player:

- abrir um modal sobre o contexto atual;
- manter a URL como `/[usuario]/compartilhar`;
- permitir fechar o modal e voltar ao conteúdo anterior;
- renderizar uma página completa ao abrir a URL diretamente ou atualizar a página.

### 11.2 Estrutura

Implementar uma Intercepting Route em conjunto com uma Parallel Route:

```text
app/
  (wrapped)/
    [usuario]/
      layout.tsx
      @modal/
        default.tsx
        (.)compartilhar/
          page.tsx
      compartilhar/
        page.tsx
  layout.tsx
```

Esta é a estrutura proposta para a Etapa 03. A rota interceptada deve ficar em `app/(wrapped)/[usuario]/@modal/(.)compartilhar/page.tsx`, e a página completa em `app/(wrapped)/[usuario]/compartilhar/page.tsx`.

O segmento `(.)` é a sintaxe correta neste caso: `compartilhar` é um segmento irmão no nível de `[usuario]`, e o slot `@modal` não conta como segmento de URL. Não usar `(...)` nem `(..)` para esta estrutura. A pasta de interceptação deve ser nomeada `(.)compartilhar`, sem separar o matcher do nome do segmento.

### 11.3 Layout com slot

O layout de `[usuario]` deve receber e renderizar o slot `modal` junto com `children`. Assim, o modal fica associado ao contexto de capa e histórias do usuário:

```tsx
export default function UserLayout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <>
      {children}
      {modal}
    </>
  );
}
```

O arquivo correspondente é `app/(wrapped)/[usuario]/layout.tsx`. O contrato básico é:

- `children` representa a página atual;
- `modal` representa o slot interceptado;
- `@modal/default.tsx` retorna `null` quando não há modal ativo.

Como o slot pode não corresponder a uma página em uma navegação direta ou atualização, `default.tsx` é necessário para fornecer o fallback `null`. A rota completa de compartilhamento permanece no slot implícito `children`; a rota interceptada é renderizada em `modal`.

### 11.4 Comportamento

**Navegação suave:** ao clicar em compartilhar durante a navegação pela capa ou pelas telas da retrospectiva:

- Next.js intercepta a navegação para `/[usuario]/compartilhar`;
- o modal é renderizado no slot `@modal`;
- a URL do navegador permanece como `/[usuario]/compartilhar`;
- a página que estava aberta permanece visível por trás do modal.

**Acesso direto ou atualização:** ao abrir `/[usuario]/compartilhar` diretamente ou atualizar essa URL:

- não ocorre interceptação;
- `app/(wrapped)/[usuario]/compartilhar/page.tsx` renderiza o compartilhamento como página completa;
- o fallback `app/(wrapped)/[usuario]/@modal/default.tsx` não renderiza um modal sobre essa página.

### 11.5 Conteúdo do modal

O modal deve apresentar:

- título `Compartilhar seu GitHub Wrapped`;
- usuário do Wrapped;
- prévia visual curta;
- opções visuais de copiar link e compartilhar;
- botão para fechar;
- comportamento de foco básico.

Nesta etapa:

- copiar link pode ser implementado com `navigator.clipboard`;
- o Web Share API pode ser utilizado com fallback;
- não é necessário gerar imagem;
- não é necessário salvar arquivos;
- não é necessário integrar rede social.

O compartilhamento pode permanecer visual se as APIs forem omitidas, mas o link deve estar corretamente refletido na URL.

### 11.6 Fechamento

Implementar o fechamento sem sair da aplicação:

Quando estiver aberto como modal:

- fechar com botão, preferencialmente usando `router.back()` para restaurar a tela anterior;
- fechar ao clicar fora, se o modal tiver overlay;
- suportar a tecla `Escape`;
- retornar o foco ao elemento que abriu o modal;

Quando o compartilhamento estiver como página completa por acesso direto ou atualização, oferecer um link explícito de retorno à capa `/<usuario>`. Não depender de `router.back()` nesse caso, pois pode não haver uma página anterior da aplicação no histórico.

O gerenciamento completo de foco pode ser concluído em etapas posteriores, mas a área inicial deve ser acessível por teclado.

## 12. Cache Components e parâmetros dinâmicos

Como o projeto possui Cache Components habilitado, as rotas dinâmicas devem ser organizadas conforme a documentação desta versão do Next.js.

O projeto pode usar `generateStaticParams` para os usuários conhecidos:

```tsx
export function generateStaticParams() {
  return [
    { usuario: "lina.codes" },
    { usuario: "maria-builds" },
    { usuario: "pedro.dev" },
    { usuario: "bia.codes" },
  ];
}
```

Para outros valores de `[usuario]`, o parâmetro é runtime data.

Se `generateStaticParams` não cobrir o parâmetro encontrado:

- envolver o componente que lê `params` em `<Suspense>`;
- fornecer um fallback visual adequado;
- evitar acesso ao parâmetro fora de um limite assíncrono;
- não criar o shell completo como dependente do valor do usuário.

Os valores dos mocks conhecidos devem ser centralizados em uma lista reutilizada por `generateStaticParams`.

## 13. Estados da aplicação

### Estado normal

- usuário reconhecido;
- capa disponível;
- tela válida;
- links funcionando.

### Usuário vazio

- feedback no formulário;
- não navegar;
- manter o campo em foco, se possível.

### Usuário não cadastrado

- mostrar dados de demonstração neutros;
- ou chamar `notFound()`;
- informar claramente que não houve consulta ao GitHub.

### Tela inválida

- capturar valores diferentes de `1`, `2`, `3`, `4` e `5`;
- chamar `notFound()`;
- não renderizar uma tela vazia.

### Modal fechado

- `@modal/default.tsx` retorna `null`;
- em navegação suave, o fechamento retorna à tela anterior;
- em acesso direto, a página completa de compartilhamento continua sendo o conteúdo da rota.

## 14. Estrutura planejada de arquivos

```text
app/
  (main)/
    page.tsx
    ranking/
      page.tsx
  (wrapped)/
    [usuario]/
      layout.tsx
      page.tsx
      @modal/
        default.tsx
        (.)compartilhar/
          page.tsx
      [tela]/
        page.tsx
      compartilhar/
        page.tsx
  layout.tsx
  not-found.tsx

components/
  home/
    github-user-form.tsx
    popular-wrapped-card.tsx
    popular-wrappeds.tsx
  wrapped/
    wrapped-cover.tsx
    story-player.tsx
  ui/
    modal.tsx

lib/
  mock-data.ts
  routes.ts
```

`lib/routes.ts` é opcional e pode centralizar funções como:

- `getWrappedPath(username)`;
- `getStoryPath(username, screen)`;
- `getSharePath(username)`;
- validação de número de tela.

Os nomes dos arquivos podem ser ajustados sem criar novos padrões não utilizados.

## 15. Organização e responsabilidades

- `app/(main)/page.tsx`: página inicial.
- `app/(main)/ranking/page.tsx`: ranking fictício.
- `app/(wrapped)/[usuario]/page.tsx`: capa.
- `app/(wrapped)/[usuario]/layout.tsx`: recebe e renderiza `children` e o slot `modal`.
- `app/(wrapped)/[usuario]/[tela]/page.tsx`: tela do player.
- `app/(wrapped)/[usuario]/compartilhar/page.tsx`: página completa de compartilhamento.
- `app/(wrapped)/[usuario]/@modal/(.)compartilhar/page.tsx`: versão interceptada do compartilhamento.
- `app/(wrapped)/[usuario]/@modal/default.tsx`: fallback `null` para o slot não correspondente.
- `components/wrapped/story-player.tsx`: composição visual da tela atual.
- `components/home/github-user-form.tsx`: validação local e navegação.
- `lib/mock-data.ts`: dados e funções de consulta fictícia.
- `lib/routes.ts`: utilitários de URL, se necessário.

A separação visual da Etapa 02 deve ser preservada. A implementação desta etapa não deve criar telas duplicadas de conteúdo sem reutilizar os componentes existentes.
`app/(main)/page.tsx` será a única definição da rota `/`; não criar `app/page.tsx`.

## 16. Requisitos técnicos

### Next.js

- manter App Router;
- manter a página inicial em uma rota URL `/`;
- usar Route Groups sem alterar URLs públicas;
- usar Dynamic Segments;
- usar Intercepting Routes com Parallel Routes;
- usar `notFound()` para parâmetros inválidos;
- utilizar `generateStaticParams` para os dados conhecidos;
- respeitar os requisitos de Cache Components.

### TypeScript

- não utilizar `any`;
- tipar `params` por `PageProps` ou pelos tipos existentes do projeto;
- tipar dados de mock e funções de busca;
- tipar propriedades do modal e componentes de navegação;
- corrigir todos os erros relevantes de build e TypeScript.

### Navegação

- `Link` para navegação declarativa;
- `useRouter` para ações controladas;
- `encodeURIComponent` para nomes de usuário;
- links relativos ou absolutos construídos de forma consistente;
- sem atualização manual da URL com `window.location`.

### Componentes

- preservar `use client` apenas nos componentes que precisam de interação;
- manter páginas Server Component sempre que não precisarem de estado;
- evitar transferir toda a aplicação para componentes client;
- reutilizar `WrappedCover` e `StoryPlayer`.

### Estilização

- manter o visual da Etapa 02;
- reutilizar classes globais já existentes;
- não adicionar bibliotecas de modal sem necessidade;
- garantir responsividade e ausência de overflow horizontal;
- manter foco visível em links e controles.

## 17. Acessibilidade

- preservar elementos `main`, `nav`, `section`, `header` e `footer`;
- manter `aria-label` em controles do player;
- mostrar progresso em texto ou atributo acessível;
- indicar o estado atual da tela;
- marcar o modal como diálogo quando implementado;
- fechar o modal pela tecla `Escape`;
- preservar foco ao fechar;
- manter contraste adequado;
- não depender exclusivamente de cor para indicar progresso ou estado.

## 18. Fora do escopo

Esta etapa não inclui:

- chamadas à API do GitHub;
- geração real do Wrapped;
- autenticação;
- Supabase;
- banco de dados;
- persistência;
- cache de métricas externas;
- Server Actions;
- API Routes;
- layouts persistentes da Etapa 04;
- avanço automático do player da Etapa 05;
- atalhos de teclado avançados;
- download ou geração de imagens;
- compartilhamento em redes sociais;
- analytics;
- testes automatizados complexos.

## 19. Implementação planejada

### Passo 1: Criar a estrutura de rotas

- organizar a página inicial e o ranking em um Route Group;
- criar as rotas dinâmicas da capa, das telas e do compartilhamento;
- criar `not-found.tsx`.

### Passo 2: Preparar dados e utilidades

- adicionar funções tipadas para localizar usuários;
- centralizar nomes conhecidos;
- criar utilitários opcionais de construção de URLs;
- validar os índices das telas.

### Passo 3: Conectar a navegação da página inicial

- alterar o formulário para navegar;
- remover o `@` inicial antes da navegação;
- transformar cards populares em links;
- preservar o estado vazio e o feedback visual.

### Passo 4: Implementar a capa e as telas

- reutilizar componentes existentes;
- renderizar dados conforme `[usuario]`;
- construir links de avanço e retorno;
- implementar o índice de 1 a 5.

### Passo 5: Implementar ranking

- criar a página estática `/ranking`;
- reutilizar os dados populares;
- criar links para cada Wrapped;
- manter responsividade.

### Passo 6: Implementar o modal interceptado

- criar slot `@modal`;
- criar fallback `default.tsx`;
- implementar a rota completa de compartilhamento;
- implementar a versão interceptada;
- validar navegação direta, refresh e retorno.

### Passo 7: Validar

- executar lint;
- executar build;
- iniciar o servidor;
- testar rotas conhecidas e desconhecidas;
- testar navegação suave e acesso direto;
- redimensionar a página em mobile e desktop.

### README.md ao final da etapa

Ao concluir a Etapa 03, atualizar o `README.md` com uma tabela relacionando os 10 recursos obrigatórios do Next.js listados em [PLANO.md](./PLANO.md) aos arquivos em que foram implementados.

Requisitos para a tabela:

- incluir uma linha para cada um dos 10 recursos definidos em `PLANO.md`;
- registrar os arquivos do Recurso 1 que realmente foram criados e utilizados;
- identificar as rotas estáticas, rotas dinâmicas, Route Group, Intercepting Route e Parallel Route;
- deixar os recursos ainda não implementados como pendentes para serem preenchidos nas etapas correspondentes;
- não antecipar nem inventar caminhos para recursos futuros.

As linhas podem usar os nomes abaixo. Para recursos ainda não implementados, indicar que os arquivos serão preenchidos na etapa correspondente, sem listar caminhos:

| Recurso | Nome no plano | Arquivos |
| --- | --- | --- |
| 1 | Sistema de Roteamento | Preencher com os caminhos especificados abaixo após a implementação. |
| 2 | Sistema de Layouts | A preencher na Etapa 04. |
| 3 | Sistema de Navegação | A preencher na Etapa 05. |
| 4 | Loading e Streaming | A preencher na Etapa 06. |
| 5 | Tratamento de Erros | A preencher na Etapa 07. |
| 6 | Server Components | A preencher na Etapa 08. |
| 7 | Integração e Busca de Dados | A preencher na Etapa 09. |
| 8 | Sistema de Cache | A preencher na Etapa 10. |
| 9 | Server Actions | A preencher na Etapa 11. |
| 10 | API Routes | A preencher na Etapa 12. |

Para o Recurso 1, a tabela deverá apontar:

| Aspecto | Arquivos a documentar no README |
| --- | --- |
| Rotas estáticas `/` e `/ranking` | `app/(main)/page.tsx`, `app/(main)/ranking/page.tsx` |
| Rotas dinâmicas da capa, histórias e compartilhamento | `app/(wrapped)/[usuario]/page.tsx`, `app/(wrapped)/[usuario]/[tela]/page.tsx`, `app/(wrapped)/[usuario]/compartilhar/page.tsx` |
| Route Group | Pastas `(main)` e `(wrapped)` nos caminhos das rotas acima |
| Intercepting Route | `app/(wrapped)/[usuario]/@modal/(.)compartilhar/page.tsx` |
| Parallel Route e integração do slot | `app/(wrapped)/[usuario]/@modal/default.tsx`, `app/(wrapped)/[usuario]/layout.tsx` |

O README também deverá incluir instruções breves para testar: iniciar com `npm run dev`; abrir `/`, `/ranking`, `/<usuario>` e `/<usuario>/<tela>`; navegar pelo link de compartilhamento e confirmar que o modal aparece mantendo a URL `/[usuario]/compartilhar`; depois abrir essa URL diretamente e atualizá-la para confirmar que o compartilhamento é exibido como página completa.

## 20. Critérios de aceite

A Etapa 03 estará concluída somente quando todos os itens forem verdadeiros:

- [ ] `/` continua renderizando a página inicial;
- [ ] `/` está definida exclusivamente em `app/(main)/page.tsx`, sem `app/page.tsx`;
- [ ] `/ranking` renderiza o ranking fictício;
- [ ] `/[usuario]` renderiza uma capa dinâmica;
- [ ] `/[usuario]/[tela]` renderiza telas válidas de `1` a `5`;
- [ ] telas inválidas exibem a página 404;
- [ ] `/[usuario]/compartilhar` possui página completa;
- [ ] o compartilhamento abre em modal em navegação suave;
- [ ] atualização ou acesso direto abre a página completa de compartilhamento;
- [ ] a rota interceptada usa `app/(wrapped)/[usuario]/@modal/(.)compartilhar/page.tsx`;
- [ ] o slot `@modal` é renderizado por `app/(wrapped)/[usuario]/layout.tsx`;
- [ ] `app/(wrapped)/[usuario]/@modal/default.tsx` fornece o fallback do slot;
- [ ] existe pelo menos um Route Group;
- [ ] existe pelo menos uma Intercepting Route;
- [ ] existe pelo menos um slot de Parallel Route;
- [ ] o formulário navega para o usuário informado;
- [ ] cards populares apontam para rotas dinâmicas;
- [ ] os dados mockados permanecem centralizados;
- [ ] `params` são tratados conforme o Next.js 16;
- [ ] não há chamada real à API do GitHub;
- [ ] não há erros de TypeScript;
- [ ] o lint passa sem novos erros;
- [ ] o build passa;
- [ ] o servidor local responde sem erros;
- [ ] não há overflow horizontal;
- [ ] o modal possui fechamento e comportamento básico pelo teclado;
- [ ] o modo mobile e desktop foi conferido.
- [ ] o README contém a tabela dos 10 recursos, com os arquivos do Recurso 1 e os demais pendentes;
- [ ] o README explica brevemente como testar as rotas e os dois comportamentos do compartilhamento.

## 21. Validação

Executar na raiz do projeto:

```bash
npm run lint
npm run build
npm run dev
```

URLs recomendadas para testes manuais:

```text
http://localhost:3000/
http://localhost:3000/ranking
http://localhost:3000/lina.codes
http://localhost:3000/lina.codes/1
http://localhost:3000/lina.codes/5
http://localhost:3000/lina.codes/compartilhar
http://localhost:3000/lina.codes/99
http://localhost:3000/rota-inexistente
```

Validações obrigatórias:

1. abrir a página inicial;
2. enviar um usuário pelo formulário;
3. conferir a capa gerada pela rota;
4. navegar pelas cinco telas;
5. abrir o ranking;
6. entrar em um usuário conhecido pelo ranking;
7. abrir o compartilhamento por navegação suave;
8. atualizar a página de compartilhamento;
9. testar o acesso direto ao modal;
10. fechar o modal e verificar o retorno;
11. testar uma tela inexistente;
12. testar mobile e desktop;
13. verificar console do navegador e terminal;
14. corrigir todos os erros antes de concluir;
15. revisar a tabela de recursos e os passos de teste no `README.md`.

## 22. Fluxo de trabalho da etapa

Antes da implementação, o agente deverá:

1. explicar o funcionamento das rotas desta etapa;
2. indicar quais arquivos serão criados ou alterados;
3. preservar os componentes e estilos existentes;
4. implementar somente o escopo desta especificação;
5. executar lint e build;
6. testar manualmente as rotas principais;
7. explicar as decisões técnicas;
8. registrar o que foi aprendido;
9. orientar o commit da etapa.

Não iniciar a Etapa 04 sem confirmação explícita.

## 23. Registro esperado de aprendizagem

Ao concluir esta etapa, atualizar a tabela de aprendizagem de [PLANO.md](./PLANO.md) com uma descrição curta que informe:

- quais rotas foram criadas;
- como foram usados segmentos estáticos e dinâmicos;
- como o Route Group organizou o projeto;
- como a Intercepting Route apresentou o compartilhamento;
- como `Link` e `useRouter` foram utilizados;
- como o Next.js 16 tratou `params`;
- principais dificuldades e soluções encontradas.
