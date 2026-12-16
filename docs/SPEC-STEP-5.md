# SPEC-STEP-5.md - Etapa 05: Sistema de Navegação

## 1. Objetivo

Detalhar a implementação da **Etapa 05 - Sistema de Navegação (Recurso 3)** da aplicação GitHub Wrapped.

Ao final desta etapa, o player de Stories deverá funcionar como uma experiência contínua: o usuário poderá avançar e voltar pelas cinco telas com links, botões de clique, atalhos de teclado e avanço automático controlado por timer.

Esta etapa consolida a navegação já preparada nas Etapas 03 e 04. Não implementa dados reais, cache, Server Actions, API Routes, banco de dados ou integração com o GitHub.

## 2. Relação com o plano

Esta especificação deriva de [PLANO.md](./PLANO.md), especialmente da seção **ETAPA 05 - Sistema de Navegação (Recurso 3)**.

Atividades previstas:

- utilizar `Link` para navegação entre páginas;
- utilizar `useRouter` para controlar o player;
- implementar avanço automático entre Stories;
- implementar avanço por clique;
- implementar navegação pelas setas do teclado;
- implementar retorno à tela anterior.

## 3. Estado atual esperado

Antes da implementação, o projeto já deve conter:

- Next.js 16.5.1;
- React 19.3.1;
- App Router;
- TypeScript estrito;
- Cache Components habilitado;
- layouts persistentes da capa e das histórias;
- rotas dinâmicas de usuário e tela;
- cinco telas válidas em `/{usuario}/1` a `/{usuario}/5`;
- `StoryProgress` mostrando a tela atual por `useParams`;
- links anterior e próximo já presentes em `StoryPlayer`;
- fallback de carregamento para o conteúdo da página.

A etapa atual deve completar e robustecer esse comportamento. Não deve duplicar rotas, reorganizar a hierarquia de layouts já definida ou converter o fluxo em uma navegação baseada em estado local que deixe a URL desatualizada.

## 4. Regras de navegação

### 4.1 Rota da tela anterior

A navegação anterior segue estas regras:

| Tela atual | Destino anterior |
| --- | --- |
| 1 | `/{usuario}` |
| 2 | `/{usuario}/1` |
| 3 | `/{usuario}/2` |
| 4 | `/{usuario}/3` |
| 5 | `/{usuario}/4` |

O destino anterior já pode ser calculado pela página e fornecido ao `StoryPlayer` por `previousPath`.

### 4.2 Rota da próxima tela

A navegação próxima segue estas regras:

| Tela atual | Destino próximo |
| --- | --- |
| 1 | `/{usuario}/2` |
| 2 | `/{usuario}/3` |
| 3 | `/{usuario}/4` |
| 4 | `/{usuario}/5` |
| 5 | `/{usuario}/compartilhar` |

O destino já pode ser calculado pela página e fornecido ao `StoryPlayer` por `nextPath`.

### 4.3 Navegação por URL

A URL deve permanecer a fonte da tela ativa.

Ao avançar ou voltar, a aplicação deve navegar para uma rota real do App Router. Não deve apenas atualizar um índice interno e alterar o conteúdo sem alterar o endereço.

Exemplos:

- avançar da tela 1 para a tela 2: `/lina.codes/2`;
- voltar da tela 4 para a tela 3: `/lina.codes/3`;
- avançar da tela 5: `/lina.codes/compartilhar`.

Ao recarregar qualquer rota válida, o player deve continuar mostrando a tela correspondente.

## 5. Link

Os controles visuais de avançar e voltar devem continuar usando `Link` do `next/link`.

O `StoryPlayer` já pode receber os caminhos anterior e próximo da página servidor. O componente deve aplicar `Link` quando o destino existir e não deve criar URLs manualmente se já existirem funções centralizadas em `lib/routes.ts`.

Usar os helpers:

- `getWrappedPath(username)`;
- `getStoryPath(username, screen)`;
- `getSharePath(username)`.

Regras:

- não concatenar strings para formar URLs;
- preservar o usuário normalizado;
- utilizar `encodeURIComponent` por meio dos helpers;
- manter links com textos acessíveis por `aria-label`;
- não remover o suporte a navegação por teclado entre links;
- não usar `href="#"`.

Os dois controles podem permanecer posicionados sobre as metades esquerda e direita do player, como feito pelo CSS atual.

## 6. useRouter

`useRouter` deve ser usado nos comportamentos imperativos que não são navegação direta de um usuário por um elemento link:

- timer de avanço automático;
- tecla de seta esquerda;
- tecla de seta direita;
- eventual prevenção ou reinicialização do timer após uma navegação manual.

Exemplo conceitual:

```tsx
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

const router = useRouter();

useEffect(() => {
  const timer = window.setTimeout(() => {
    router.push(nextPath);
  }, STORY_DURATION_MS);

  return () => window.clearTimeout(timer);
}, [nextPath, router, screen]);
```

`useRouter` deve receber um destino já validado pela página. Não deve buscar dados nem decidir o número da próxima tela fora das funções existentes.

O componente que usa `useRouter` e timers deve ser um Client Component. Como `StoryPlayer` já recebe dados preparados pelo servidor e não precisa buscar dados, o `useRouter` pode ser aplicado diretamente nele sem mover a história inteira para uma árvore puramente cliente.

## 7. Avanço automático

### 7.1 Regra geral

Cada tela válida deve permanecer ativa por um intervalo fixo antes de navegar automaticamente para a próxima rota.

Definição inicial recomendada:

```ts
const STORY_DURATION_MS = 8_000;
```

O valor pode ser extraído como constante no componente ou em `lib/routes.ts` apenas se houver reutilização real. Não definir intervalos aleatórios por renderização.

Comportamento:

- tela 1: avança para `/[usuario]/2` após o intervalo;
- tela 2: avança para `/[usuario]/3`;
- tela 3: avança para `/[usuario]/4`;
- tela 4: avança para `/[usuario]/5`;
- tela 5: avança para `/[usuario]/compartilhar`.

### 7.2 Reinício do timer

O timer deve ser:

- criado ao entrar em uma tela;
- limpo ao sair da tela;
- reiniciado quando `screen` ou `nextPath` mudar;
- limpo no cleanup do efeito;
- cancelado ao desmontar o componente.

Não utilizar intervalos acumulados ou vários timers simultâneos.

O timer não deve ser iniciado para a preview estática da página inicial.

### 7.3 Pausa opcional

Para melhorar legibilidade e evitar avanço inesperado durante interação, a etapa pode pausar o timer quando o player estiver com o foco dentro ou quando o usuário estiver com o ponteiro sobre ele.

Esta pausa é opcional e não pode impedir o avanço normal em uso comum.

Caso seja implementada:

- o timer deve cancelar e restaurar pelo mesmo efeito;
- não pode criar timers duplicados;
- não pode substituir a navegação por estado local;
- o estado de pausa pode ser local no componente cliente;
- o intervalo total pode reiniciar ao retirar hover/foco.

Se não houver uma implementação clara e testável, a especificação inicial deve manter o avanço contínuo sem pausa.

## 8. Avanço e retorno por clique

As áreas laterais do player devem continuar funcionando como controles visuais de navegação:

- metade esquerda: destino anterior;
- metade direita: destino próximo.

Na tela 1:

- a área esquerda leva à capa;
- a área direita leva à tela 2.

Na tela 5:

- a área esquerda leva à tela 4;
- a área direita leva à página completa de compartilhamento.

Os controles devem:

- preservar o destino fornecido pela página;
- manter tamanho suficiente para uso por toque;
- não cobrir texto importante;
- manter foco visível;
- continuar sendo elementos clicáveis sem JavaScript, por meio de `Link`.

O uso de `useRouter` no clique não é necessário se a navegação lateral já estiver implementada como `Link`. `useRouter` continua obrigatório para timer e teclas.

## 9. Navegação pelo teclado

O player deve observar teclas direcionais no documento:

- `ArrowLeft`: voltar;
- `ArrowRight`: avançar.

A implementação recomendada é um `useEffect` com listener em `keydown`, com remoção no cleanup.

Regras:

- navegar apenas quando houver `previousPath` ou `nextPath`;
- verificar `event.altKey`, `event.ctrlKey`, `event.metaKey` e `event.shiftKey` antes de executar navegação por tecla;
- ignorar eventos disparados em campos de texto, áreas editáveis ou elementos que aceitem entrada;
- não capturar teclado enquanto um modal estiver aberto;
- não impedir o comportamento padrão de teclas fora do player;
- remover o listener ao sair da rota.

Não é obrigatório implementar `ArrowUp`, `ArrowDown`, `Home`, `End` ou `Space` nesta etapa.

Exemplo conceitual:

```tsx
useEffect(() => {
  function handleKeyDown(event: KeyboardEvent) {
    if (
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey
    ) {
      return;
    }

    if (event.key === "ArrowLeft" && previousPath) {
      router.push(previousPath);
    }

    if (event.key === "ArrowRight" && nextPath) {
      router.push(nextPath);
    }
  }

  window.addEventListener("keydown", handleKeyDown);
  return () => window.removeEventListener("keydown", handleKeyDown);
}, [nextPath, previousPath, router]);
```

É importante que o listener não use o número da tela atual como índice mutável independente da URL. Os caminhos são fornecidos pela página, enquanto `screen` serve apenas para o conteúdo e a acessibilidade.

## 10. Integração com o layout persistente

A barra de progresso permanece no `StoryRouteShell` ou no layout persistente criado na Etapa 04.

Esta etapa não deve transferir a barra de volta para `StoryPlayer`, porque duplicaria o indicador quando o layout persistisse entre as telas.

Ao mudar de rota:

1. o layout raiz permanece montado;
2. o layout de usuário permanece montado;
3. o shell do player permanece montado;
4. `useParams` atualiza a barra;
5. o conteúdo da página filha muda;
6. o timer da tela anterior é cancelado;
7. um novo timer é criado para a nova tela.

O componente `StoryPlayer` não deve forçar remontagem do layout por `key`.

## 11. Arquivos diretamente relacionados

### Revisar

- `app/(wrapped)/[usuario]/[tela]/page.tsx`;
- `app/(wrapped)/[usuario]/[tela]/layout.tsx`;
- `app/(wrapped)/[usuario]/layout.tsx`;
- `components/wrapped/story-player.tsx`;
- `components/wrapped/story-route-shell.tsx`;
- `components/wrapped/story-progress.tsx`;
- `lib/routes.ts`;
- `app/globals.css`;
- `README.md`;
- `docs/PLANO.md`.

### Criar

- nenhum arquivo é obrigatório nesta etapa;
- novos componentes só devem ser criados se forem necessários para separar claramente o timer ou os controles do player.

Não criar arquivos e hooks novos apenas para demonstrar conceitos. A primeira implementação deve preferir alterações coerentes nos arquivos existentes.

## 12. Implementação planejada

### Passo 1: Revisar os destinos

- confirmar que `previousPath` e `nextPath` estão corretos;
- revisar todas as telas de 1 a 5;
- confirmar o destino da tela 5 para compartilhamento;
- confirmar o destino da tela 1 para a capa;
- manter o uso dos helpers de `lib/routes.ts`.

### Passo 2: Preparar o componente de navegação

- adicionar `"use client"` a `StoryPlayer`, caso o timer e o listener sejam implementados nele;
- manter a leitura dos dados mockados na página servidor;
- passar `wrapped`, `screen`, `previousPath` e `nextPath` por props;
- não consultar API ou banco no componente cliente;
- manter `progressIndicator` para preview ou composição futura.

### Passo 3: Implementar `useRouter`

- importar `useRouter` de `next/navigation`;
- usar `router.push` no timer e nas setas;
- não usar `router.refresh` para navegar entre telas;
- não usar `window.location` ou navegação completa por HTML.

### Passo 4: Implementar avanço automático

- definir `STORY_DURATION_MS`;
- criar um efeito dependente de `screen`, `nextPath` e `router`;
- chamar `router.push(nextPath)` após o intervalo;
- limpar o timer no cleanup;
- não iniciar timer na preview estática.

### Passo 5: Implementar teclado

- adicionar listener de `keydown`;
- implementar `ArrowLeft` e `ArrowRight`;
- remover o listener no cleanup;
- preservar os links como fallback sem JavaScript;
- impedir navegação quando há teclas modificadoras.

### Passo 6: Preservar navegação manual

- manter os links laterais;
- conferir estados das áreas de clique;
- confirmar que os links anunciam corretamente a ação;
- não substituir links por botões que recarreguem a página.

### Passo 7: Atualizar documentação

- atualizar o Recurso 3 no `README.md`;
- relacionar `StoryPlayer`, `StoryRouteShell`, `StoryProgress`, `lib/routes.ts` e a página dinâmica;
- atualizar a linha da Etapa 05 em `docs/PLANO.md`;
- não marcar a Etapa 06 como concluída.

### Passo 8: Validar

- executar lint, build e servidor local;
- testar links, timer, teclado e retorno;
- conferir a URL em todas as navegações;
- testar desktop e mobile;
- corrigir erros antes do registro final.

## 13. Tipos e acessibilidade

- não utilizar `any`;
- tipar props e handlers;
- manter o modo TypeScript estrito;
- manter `aria-label` nos controles;
- manter `role="article"` ou semântica apropriada no slide;
- manter navegação lateral acessível por teclado por meio de `Link`;
- não indicar apenas visualmente que houve avanço ou retorno;
- manter o contador do slide perceptível;
- preservar foco visível com o CSS global.

No timer automático não deve haver mudança surpreendente sem indicação visual. O progresso existente deve acompanhar a transição.

## 14. Fora do escopo

Nesta etapa não implementar:

- busca real de dados no GitHub;
- Server Components que façam fetch;
- cache;
- Server Actions;
- API Routes;
- Supabase;
- banco de dados;
- estados de loading personalizados além da base já definida;
- `error.tsx`;
- downloads;
- geração de imagem;
- compartilhamento real além da rota já existente;
- métricas reais;
- gesto de swipe;
- arrastar para avançar;
- pause avançado por vídeo;
- animações complexas de transição;
- swipe em dispositivos móveis;
- atalhos adicionais não definidos pelo plano.

Gestos e regras adicionais podem pertencer a uma evolução futura, não a esta etapa.

## 15. Critérios de aceite

A Etapa 05 estará concluída somente quando todos os itens forem verdadeiros:

- [ ] existe navegação por `Link` para a tela anterior e próxima;
- [ ] `useRouter` controla timer ou navegação imperativa;
- [ ] a tela 1 volta para a capa;
- [ ] as telas 2 a 4 avançam e voltam pelas rotas corretas;
- [ ] a tela 5 avança para compartilhamento;
- [ ] a tela 5 volta para a tela 4;
- [ ] o avanço automático navega para a próxima URL;
- [ ] o timer da tela anterior é cancelado ao mudar de rota;
- [ ] somente um timer ativo é criado por tela;
- [ ] `ArrowLeft` navega para a tela anterior;
- [ ] `ArrowRight` navega para a próxima tela;
- [ ] atalhos não interferem em campos ou teclas modificadas;
- [ ] os controles laterais funcionam por clique e toque;
- [ ] a URL corresponde ao conteúdo exibido;
- [ ] a barra de progresso continua sincronizada com `useParams`;
- [ ] a navegação não remonta layouts persistentes de forma indevida;
- [ ] a preview da home não inicia timer;
- [ ] o Recurso 3 está atualizado no `README.md`;
- [ ] o registro da Etapa 05 está atualizado em `docs/PLANO.md`;
- [ ] não há dados externos ou funcionalidades de etapas futuras;
- [ ] não há erros de TypeScript;
- [ ] lint passa;
- [ ] build passa;
- [ ] servidor local responde sem erros;
- [ ] interface foi conferida em mobile e desktop.

## 16. Validação

Executar na raiz do projeto:

```bash
npm run lint
npm run build
npm run dev
```

Validações manuais:

1. abrir `/lina.codes/1`;
2. confirmar que a URL e a tela correspondem ao número 1;
3. aguardar o intervalo automático e confirmar o avanço para `/lina.codes/2`;
4. usar a área ou o link esquerdo e voltar à tela 1;
5. usar `ArrowRight` e avançar;
6. usar `ArrowLeft` e voltar;
7. navegar manualmente pelas telas 1, 2, 3, 4 e 5;
8. confirmar que a tela 5 avança para `/lina.codes/compartilhar`;
9. voltar ao player pela navegação disponível;
10. confirmar que o timer não cria múltiplas navegações;
11. recarregar uma URL direta de tela;
12. abrir uma tela em viewport mobile;
13. abrir uma tela em viewport desktop;
14. confirmar que a barra permanece montada e atualiza o segmento ativo;
15. testar os atalhos e os links com o console aberto;
16. voltar à página inicial e confirmar que não existe timer ativo.

Validar valores inválidos:

- `/lina.codes/99` deve continuar exibindo `notFound`;
- nenhuma função de teclado deve tentar navegar a partir de uma rota inválida;
- voltar e avançar devem respeitar apenas números válidos de 1 a 5.

## 17. Fluxo de trabalho da etapa

Antes da implementação, o agente deve:

1. explicar a diferença entre `Link` e `useRouter`;
2. explicar o timer e o controle da vida útil dos efeitos;
3. listar os arquivos que serão alterados;
4. implementar somente o escopo desta especificação;
5. explicar por que a URL continua como fonte da tela ativa;
6. explicar por que o layout não deve remontar;
7. executar lint, build e testes manuais;
8. atualizar o Recurso 3 no `README.md`;
9. registrar o aprendizado em `docs/PLANO.md`;
10. orientar a criação do commit da Etapa 05.

Não iniciar a Etapa 06 sem confirmação explícita.

## 18. Registro esperado de aprendizagem

Ao concluir, atualizar a linha da Etapa 05 em [PLANO.md](./PLANO.md) com uma descrição curta que informe:

- quais formas de navegação foram implementadas;
- como `Link` foi aplicado;
- como `useRouter` foi aplicado;
- como o timer automático foi controlado;
- como o teclado foi integrado;
- como `ArrowLeft` e `ArrowRight` mantêm a URL sincronizada;
- qual foi a principal dificuldade;
- o que foi compreendido sobre navegação imperativa e declarativa no Next.js.
