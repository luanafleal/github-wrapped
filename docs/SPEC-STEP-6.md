# SPEC-STEP-6.md - Etapa 06: Loading e Streaming

## 1. Objetivo

Detalhar a implementação da **Etapa 06 - Loading e Streaming (Recurso 4)** da aplicação GitHub Wrapped.

Ao final desta etapa, a aplicação deverá apresentar estados de carregamento claros e renderização progressiva enquanto conteúdo assíncrono ou dependente da rota estiver sendo preparado.

A etapa deve consolidar o uso de `loading.tsx` e `Suspense`, sem antecipar a integração real com o GitHub, Supabase, cache de dados ou tratamento avançado de erros.

## 2. Relação com o plano

Esta especificação deriva de [PLANO.md](./PLANO.md), especialmente da seção **ETAPA 06 - Loading e Streaming (Recurso 4)**.

Atividades previstas:

- criar `loading.tsx` nas telas da retrospectiva;
- implementar pelo menos dois componentes `Suspense` independentes;
- aplicar `Suspense` na Home ou no Ranking;
- criar estados visuais de carregamento.

## 3. Estado atual esperado

Antes da implementação, o projeto já deve conter:

- Next.js 16.5.1;
- React 19.3.1;
- App Router;
- TypeScript estrito;
- Cache Components habilitado;
- rotas da Home, Ranking, capa, Stories e compartilhamento;
- layouts persistentes do Wrapped;
- `StoryRouteShell` e `StoryProgress`;
- dados fictícios centralizados em `lib/mock-data.ts`;
- um `Suspense` já utilizado em partes do layout e da página dinâmica.

A Etapa 06 deve transformar esses limites existentes em estados de carregamento consistentes e, quando necessário, criar limites adicionais. Não deve duplicar layouts, substituir dados reais por abstrações novas ou implementar fetch de API nesta etapa.

## 4. Conceitos utilizados

### 4.1 Loading UI com `loading.tsx`

`loading.tsx` é um arquivo de carregamento especial do App Router. Ele cria uma UI de fallback para uma rota ou segmento enquanto o conteúdo da árvore correspondente está sendo preparado.

Nesta etapa, o arquivo recomendado é:

```text
app/(wrapped)/[usuario]/[tela]/loading.tsx
```

Ele será aplicado às navegações internas das cinco telas. Deve representar visualmente um estado temporário da história e não uma página de erro.

Exemplo estrutural:

```tsx
export default function StoryLoading() {
  return (
    <div className="story-loading" aria-live="polite" aria-busy="true">
      <div className="story-loading-card">
        <div className="story-loading-progress" />
        <div className="story-loading-line story-loading-line--title" />
        <div className="story-loading-line story-loading-line--short" />
        <div className="story-loading-block" />
      </div>
      <p>Carregando história...</p>
    </div>
  );
}
```

O fallback não precisa reproduzir exatamente a tela final, mas deve respeitar a identidade visual, ocupar o espaço adequado e evitar saltos bruscos.

### 4.2 `Suspense`

`Suspense` permite que uma parte da interface aguarde dados assíncronos enquanto o restante da página é exibido.

No projeto, ele pode envolver:

- resolução dos `params`;
- navegação derivada do usuário;
- conteúdo da história;
- uma seção assíncrona da Home;
- uma seção assíncrona do Ranking;
- conteúdo futuro que dependa de dados externos.

Exemplo conceitual:

```tsx
import { Suspense } from "react";

<Suspense fallback={<StoryLoading />}>
  <StoryContent params={params} />
</Suspense>
```

O fallback pode ser um componente específico, um esqueleto ou uma versão simplificada da interface.

### 4.3 Streaming

Streaming é o envio progressivo de partes da interface pelo servidor. Em vez de esperar toda a rota ficar pronta, o Next.js pode enviar o layout e os limites já disponíveis antes de liberar o conteúdo que ainda está aguardando.

Nesta etapa:

- o layout persistente não deve desaparecer durante o carregamento;
- a barra de progresso pode permanecer renderizada;
- a navegação de usuário pode seguir em um limite próprio;
- o conteúdo da história pode ser liberado em outro limite;
- cada limite deve possuir um fallback visual coerente.

### 4.4 Streaming não é loading indefinido

Os estados de carregamento devem ser:

- temporários;
- perceptíveis;
- acessíveis;
- visualmente estáveis;
- compatíveis com a estrutura da página.

Não usar `loading.tsx` para esconder erros permanentes. Não criar timers de loading como solução para dados ausentes. Não utilizar `setInterval` ou animações JavaScript para simular carregamento.

### 4.5 Cache Components e limites assíncronos

Com Cache Components habilitado, o uso de `params` ou APIs assíncronas pode exigir limites de `Suspense`. Os componentes que dependem da URL devem ser isolados em limites pequenos, em vez de envolver a aplicação inteira.

Em particular:

- `StoryProgress` já pode continuar protegido por `Suspense`;
- `StoryRouteNavigation` pode permanecer em um limite próprio;
- `StoryContent` deve manter seu limite próprio;
- a Home ou o Ranking deve conter pelo menos dois limites independentes, além dos limites existentes nas Stories;
- componentes visuais que não dependem de dados não devem ficar dentro de limites desnecessários.

## 5. Escopo funcional

### 5.1 Loading da rota de telas

Criar `app/(wrapped)/[usuario]/[tela]/loading.tsx`.

O arquivo deve mostrar:

- área equivalente ao player;
- indicação de carregamento;
- fallback visual estável;
- texto acessível como “Carregando história...”;
- estados preparados para mobile e desktop.

O fallback não deve renderizar dados fictícios como se já fossem os dados finais da história.

### 5.2 Primeiro limite `Suspense`

O conteúdo da história em `app/(wrapped)/[usuario]/[tela]/page.tsx` deve permanecer protegido por `Suspense`.

O limite recomendado envolve `StoryContent`, pois esse componente resolve:

- `params`;
- usuário normalizado;
- validação da tela;
- dados fictícios da história;
- caminhos anterior e próximo;
- composição de `StoryPlayer`.

Exemplo:

```tsx
export default function StoryPage({
  params,
}: {
  params: Promise<{ usuario: string; tela: string }>;
}) {
  return (
    <Suspense fallback={<StoryLoading />}>
      <StoryContent params={params} />
    </Suspense>
  );
}
```

O fallback usado aqui não deve ser uma tela vazia. Pode compartilhar um componente visual com `loading.tsx`, mas o componente não pode introduzir dados assíncronos próprios sem necessidade.

### 5.3 Limites `Suspense` independentes no Ranking

O enunciado original exige pelo menos dois limites `Suspense` independentes na Home ou no Ranking. Para cumprir esse requisito sem ambiguidade, o Ranking deve ter dois limites irmãos, cada um envolvendo uma seção diferente:

1. um limite para a seção **Wrappeds mais visualizados**;
2. outro limite para a seção **Wrappeds mais reagidos**.

Cada seção deve:

- ter seu próprio componente Server assíncrono;
- obter os dados de uma fonte mockada e independente;
- possuir seu próprio fallback visual;
- poder renderizar sem aguardar a outra seção.

O cabeçalho do Ranking e qualquer conteúdo estático devem permanecer fora desses limites para aparecerem imediatamente. Os dois limites precisam ser irmãos, não aninhados: o fallback de uma seção não pode substituir o conteúdo nem o fallback da outra.

Os dados atuais são fictícios. Nesta etapa, os valores de visualizações e reações também serão fictícios e usados somente para compor as duas listas. Não implementar reação interativa, contagem real, persistência ou integração externa.

Exemplo conceitual:

```tsx
<main className="site-shell ranking-page">
  <RankingHeader />
  <Suspense fallback={<MostViewedLoading />}>
    <MostViewedWrappeds />
  </Suspense>
  <Suspense fallback={<MostReactedLoading />}>
    <MostReactedWrappeds />
  </Suspense>
</main>
```

O limite de `StoryRouteNavigation` existente em `app/(wrapped)/[usuario]/layout.tsx` e o limite de `StoryProgress` em `components/wrapped/story-route-shell.tsx` devem ser preservados enquanto continuarem necessários. Eles não contam para o requisito dos dois limites no Ranking.

### 5.4 Dados e carregamento das seções

O Ranking atual mostra um único grid síncrono de Wrappeds fictícios. Nesta etapa, ele deve ser organizado em duas seções independentes:

- **Wrappeds mais visualizados** — lista ordenada por uma contagem fictícia de visualizações;
- **Wrappeds mais reagidos** — lista ordenada por uma contagem fictícia de reações.

Os dados podem vir das fixtures já existentes em `lib/mock-data.ts`, complementadas apenas pelos campos fictícios necessários para as duas ordenações. Não criar um novo produto de reações: a segunda seção apenas apresenta números mockados, sem controles interativos.

Cada componente de seção deve aguardar sua própria função mock assíncrona. As funções podem resolver imediatamente os dados existentes; não adicionar espera artificial para fazer o fallback permanecer visível. O estado pendente e o conteúdo final de uma seção não devem depender do limite ou da função da outra.

Os fallbacks devem preservar a geometria geral das seções finais e usar skeletons próprios. Uma seção não deve renderizar o fallback da outra nem bloquear o cabeçalho do Ranking.

### 5.5 Estado visual de carregamento

Adicionar estilos em `app/globals.css` para os fallbacks das Stories e das duas seções do Ranking.

Os estilos devem:

- usar as cores e tokens já existentes;
- usar animações discretas, preferencialmente `prefers-reduced-motion`;
- evitar layout shift excessivo;
- preservar largura, altura e posicionamento próximos ao conteúdo real;
- funcionar em 320 px, 390 px, 768 px e 1440 px;
- não depender de imagens externas;
- não usar texto piscando excessivamente.

Exemplos de classes:

- `.story-loading`;
- `.story-loading-card`;
- `.story-loading-progress`;
- `.story-loading-line`;
- `.story-loading-block`;
- `.ranking-section-loading`;
- `.most-viewed-loading`;
- `.most-reacted-loading`.

Não é necessário criar uma biblioteca de skeletons. Use poucos componentes reutilizáveis e nomes claros.

## 6. Streaming sem atraso artificial

As fixtures existentes são síncronas. Para que os dois limites do Ranking representem pontos reais de suspensão, cada seção deve usar uma leitura mockada assíncrona que devolva apenas os dados fictícios da própria seção.

Essa leitura assíncrona:

- não deve chamar a API do GitHub, Supabase ou banco de dados;
- não deve usar credenciais;
- não deve manter estado no navegador;
- não deve introduzir espera artificial;
- pode ser substituída por uma busca real em etapas posteriores, sem implementar essa busca agora.

Não adicionar `setTimeout`, timers JavaScript, animações ou atrasos artificiais para manter os fallbacks na tela. Para validação em desenvolvimento, usar o Next.js DevTools (Navigation Inspector e Route Info) para inspecionar os estados de carregamento e conferir que cada limite tem seu fallback próprio. Quando o conteúdo resolver imediatamente, a brevidade do fallback não deve ser tratada como falha nem corrigida com uma espera artificial.

## 7. Arquivos diretamente relacionados

### Revisar

- `app/(wrapped)/[usuario]/[tela]/page.tsx`;
- `app/(wrapped)/[usuario]/[tela]/layout.tsx`;
- `app/(wrapped)/[usuario]/layout.tsx`;
- `app/(main)/ranking/page.tsx`;
- `lib/mock-data.ts`;
- `app/globals.css`;
- `README.md`;
- `docs/PLANO.md`.

### Criar ou modificar

Arquivos obrigatórios:

- `app/(wrapped)/[usuario]/[tela]/loading.tsx`.
- atualizar `app/(main)/ranking/page.tsx` para incluir os dois limites independentes.

Arquivos opcionais, apenas se forem necessários:

- componente de skeleton para Story;
- componentes de skeleton para as seções de mais visualizados e mais reagidos.

Não criar arquivos novos apenas para demonstrar o conceito. Preferir componentes locais ou componentes existentes; separar arquivos somente se isso deixar as duas seções mais claras.

## 8. Implementação planejada

### Passo 1: Criar o fallback da rota de telas

- adicionar `loading.tsx` em `app/(wrapped)/[usuario]/[tela]/`;
- criar uma estrutura visual semelhante ao player;
- incluir texto “Carregando história...”;
- configurar `aria-live` e `aria-busy`;
- não incluir botão de navegação ou dados finais.

### Passo 2: Consolidar o limite de `StoryContent`

- manter o componente assíncrono que resolve `params`;
- envolver `StoryContent` em `Suspense`;
- substituir fallback textual por um componente ou estrutura visual;
- não envolver o layout inteiro desnecessariamente.

### Passo 3: Implementar as duas seções independentes do Ranking

- organizar os dados mockados em “Wrappeds mais visualizados” e “Wrappeds mais reagidos”;
- envolver cada seção em seu próprio `Suspense`, como limites irmãos;
- manter o cabeçalho e o conteúdo estático do Ranking fora dos limites;
- atribuir um fallback próprio a cada seção;
- confirmar que cada seção usa sua própria leitura assíncrona e não aguarda a outra;
- não contar os limites de Story, navegação ou progresso para este requisito.

### Passo 4: Criar estilos de loading

- adicionar classes em `app/globals.css`;
- usar animação CSS discreta somente se necessária;
- respeitar `prefers-reduced-motion`;
- evitar overflow horizontal;
- manter proporções próximas ao conteúdo final;
- não usar timers ou animações JavaScript para simular carregamento.

### Passo 5: Atualizar documentação

- atualizar o Recurso 4 no `README.md`;
- registrar o aprendizado da Etapa 06 em `docs/PLANO.md`;
- documentar os dois limites independentes do Ranking e os fallbacks próprios;
- não marcar outras etapas como concluídas;
- não alterar o escopo da Etapa 07.

### Passo 6: Executar validação

- executar lint;
- executar build;
- iniciar o servidor local;
- navegar entre telas das Stories e confirmar os fallbacks;
- abrir `/ranking` e inspecionar separadamente os estados das duas seções;
- confirmar que o cabeçalho permanece visível e que uma seção não bloqueia a outra;
- usar Next.js DevTools para inspecionar os limites sem adicionar latência artificial;
- validar desktop e mobile.

## 9. Acessibilidade

Os estados de carregamento devem:

- informar que o conteúdo está sendo carregado;
- utilizar `aria-live="polite"` ou texto equivalente apenas quando adequado;
- indicar estado ocupado com `aria-busy="true"` no contêiner temporário;
- não anunciar skeleton por vários elementos visuais;
- não remover a semântica da barra de navegação permanentemente;
- respeitar `prefers-reduced-motion`;
- manter contraste suficiente;
- não depender apenas de movimento ou cor para indicar carregamento.

O fallback não deve capturar foco. Quando o conteúdo terminar, o foco não deve ser removido ou enviado para um elemento inesperado.

## 10. Critérios de aceite

A Etapa 06 estará concluída somente quando todos os itens forem verdadeiros:

- [ ] existe `loading.tsx` em `app/(wrapped)/[usuario]/[tela]/`;
- [ ] o fallback das Stories possui estrutura visual compatível com o player;
- [ ] `StoryContent` está protegido por `Suspense`;
- [ ] o Ranking possui uma seção “Wrappeds mais visualizados”;
- [ ] o Ranking possui uma seção “Wrappeds mais reagidos”;
- [ ] cada seção do Ranking está dentro de seu próprio limite `Suspense` irmão e independente;
- [ ] cada limite do Ranking tem um fallback visual próprio;
- [ ] cada seção pode renderizar sem aguardar a outra;
- [ ] os dados e as contagens das duas seções são explicitamente fictícios;
- [ ] os limites existentes de `StoryRouteNavigation` e `StoryProgress` foram revisados e preservados quando necessários;
- [ ] o layout persistente continua visível durante o carregamento;
- [ ] os fallbacks não mostram dados finais como se já estivessem carregados;
- [ ] há estados visuais de loading no CSS;
- [ ] a animação respeita `prefers-reduced-motion`;
- [ ] não há overflow horizontal em mobile;
- [ ] os estados foram testados em 320 px, 390 px, 768 px e 1440 px;
- [ ] a navegação entre telas continua funcionando;
- [ ] o `loading.tsx` não substitui nem altera o tratamento existente de telas inválidas;
- [ ] não foi usada API real do GitHub;
- [ ] não foi usado banco ou Supabase;
- [ ] não foi implementado tratamento avançado de erros;
- [ ] não há timer, atraso artificial ou animação JavaScript para simular carregamento;
- [ ] não há erros de TypeScript;
- [ ] lint passa;
- [ ] build passa;
- [ ] servidor local responde sem erros;
- [ ] o Recurso 4 está atualizado no `README.md`;
- [ ] o registro da Etapa 06 está atualizado em `docs/PLANO.md`.

## 11. Validação

Executar na raiz do projeto:

```bash
npm run lint
npm run build
npm run dev
```

Validações manuais:

1. abrir `/lina.codes/1`;
2. confirmar que o layout persistente continua presente;
3. inspecionar o fallback de Story com o Next.js DevTools;
4. navegar pelas telas 1, 2, 3, 4 e 5;
5. confirmar que o carregamento termina com o conteúdo correto;
6. abrir `/ranking`;
7. confirmar que o Ranking mostra as seções “Wrappeds mais visualizados” e “Wrappeds mais reagidos”;
8. usar o Next.js DevTools para inspecionar o fallback de cada seção;
9. confirmar que os fallbacks são distintos, que o cabeçalho permanece visível e que as seções são limites irmãos;
10. confirmar que os dados finais substituem os fallbacks sem carregar dados de GitHub ou banco;
11. recarregar uma URL direta de Story;
12. testar em 320 px, 390 px, 768 px e 1440 px;
13. ativar a preferência de movimento reduzido do sistema;
14. verificar se a animação CSS opcional fica desativada ou reduzida;
15. confirmar que não há erro no console nem latência artificial no código;
16. verificar que o conteúdo final do Ranking permanece estável após o carregamento.

Validar limites independentes:

- o fallback de “Wrappeds mais visualizados” não deve substituir o de “Wrappeds mais reagidos”;
- cada seção do Ranking deve ter seu próprio limite e leitura mockada;
- o cabeçalho do Ranking deve renderizar fora dos dois limites;
- o carregamento do conteúdo da Story não deve desmontar o layout;
- os limites do Ranking não devem depender do limite de `StoryContent` ou da navegação.

## 12. Fora do escopo

Nesta etapa não implementar:

- busca real no GitHub;
- variáveis `GITHUB_TOKEN` no navegador;
- Server Actions;
- API Routes;
- Supabase;
- banco de dados;
- `error.tsx`;
- `not-found.tsx`;
- implementação ou alteração do tratamento de erros e de telas inválidas já existente;
- limite global de erro;
- botão Tentar de novo;
- cache de dados;
- revalidação;
- retries;
- paginação;
- compartilhamento real;
- download ou geração de imagem;
- reações interativas ou persistidas;
- métricas reais;
- loading artificial permanente;
- atraso artificial, inclusive temporário, com timers JavaScript;
- transições complexas de página;
- animações dependentes de JavaScript.

Esses assuntos pertencem às etapas seguintes.

## 13. Registro esperado de aprendizagem

Ao concluir, atualizar a linha da Etapa 06 em [PLANO.md](./PLANO.md) com uma descrição curta que informe:

- onde `loading.tsx` foi criado;
- quais limites `Suspense` foram utilizados em `StoryContent` e nas duas seções do Ranking;
- como as seções de mais visualizados e mais reagidos usam dados fictícios independentes;
- como o streaming separou conteúdo imediato e conteúdo pendente;
- como o layout persistente foi preservado;
- como os skeletons foram adaptados para mobile e desktop;
- como `aria-busy`, `aria-live` e movimento reduzido foram considerados;
- qual foi a principal dificuldade;
- o que foi compreendido sobre a diferença entre loading de rota e fallback de componente.

## 14. Fluxo de trabalho da etapa

Antes da implementação, o agente deve:

1. explicar a diferença entre `loading.tsx`, `Suspense` e streaming;
2. explicar por que os limites do Ranking são irmãos e independentes;
3. listar os arquivos que serão alterados;
4. implementar somente o escopo desta especificação;
5. executar lint, build e testes manuais;
6. confirmar que o layout persistente não foi desmontado;
7. atualizar o Recurso 4 no `README.md`;
8. registrar o aprendizado em `docs/PLANO.md`;
9. orientar a criação do commit da Etapa 06;
10. aguardar confirmação explícita antes de iniciar a Etapa 07.
