# SPEC-STEP-4.md - Etapa 04: Sistema de Layouts

## 1. Objetivo

Detalhar a implementacao da **Etapa 04 - Sistema de Layouts (Recurso 2)** da aplicacao GitHub Wrapped.

Ao final desta etapa, a aplicacao deve possuir layouts organizados pelo App Router, metadados e fontes configurados no layout raiz e um layout persistente para o player de Stories.

A barra de progresso deve permanecer montada enquanto o usuario navega entre `/[usuario]/1`, `/[usuario]/2`, `/[usuario]/3`, `/[usuario]/4` e `/[usuario]/5`, sem ser desmontada e reconstruida a cada troca de tela.

Esta etapa nao implementa navegacao automatica, timers, avancos por teclado, Server Components de dados reais, cache, API do GitHub ou interacoes futuras.

## 2. Relacao com o plano

Esta especificacao deriva de [PLANO.md](./PLANO.md), especialmente da secao **ETAPA 04 - Sistema de Layouts (Recurso 2)**.

Recursos desta etapa:

- layout raiz;
- `metadata`;
- `next/font`;
- layouts aninhados;
- persistencia de layouts durante navegacao entre rotas irmas;
- estrutura persistente do player de Stories;
- composicao entre layout e paginas filhas.

## 3. Estado atual esperado

Antes da implementacao, o projeto deve conter:

- Next.js 16.5.1;
- React 19.3.1;
- App Router;
- TypeScript;
- Cache Components habilitado;
- layout raiz em `app/layout.tsx`;
- Geist e Geist Mono configurados por `next/font`;
- rotas da Etapa 03;
- componente visual `StoryPlayer`;
- dados mockados em `lib/mock-data`;
- rotas conhecidas das telas de 1 a 5.

A configuracao atual ja contem parte da base necessaria. Esta etapa deve revisar e consolidar essa base, nao duplicar o que ja estiver correto.

## 4. Conceitos utilizados

### 4.1 Layout raiz

O layout raiz de `app/layout.tsx` envolve todas as paginas da aplicacao. Ele configura elementos comuns e estruturais, como:

- elemento `<html>`;
- idioma da pagina;
- classes das fontes;
- estilos globais;
- metadados da aplicacao.

O layout raiz deve permanecer estavel em toda navegacao interna.

### 4.2 Layout aninhado

Um layout aninhado envolve apenas as rotas abaixo do segmento em que foi definido.

Neste projeto, `app/(wrapped)/[usuario]/layout.tsx` ja envolve capa, historias e compartilhamento. A nova organizacao deve adicionar um layout abaixo de `[tela]` para as cinco telas do player:

```text
app/
  (wrapped)/
    [usuario]/
      layout.tsx
      page.tsx
      [tela]/
        layout.tsx
        page.tsx
      compartilhar/
        page.tsx
```

O layout da pasta `[tela]` sera compartilhado pelas URLs das historias e sera preservado na navegacao entre telas irmas.

### 4.3 Por que a barra de progresso permanece montada

Nas rotas do App Router, um layout nao recebe um remount completo quando apenas sua pagina filha muda.

Portanto, ao navegar de:

```text
/lina.codes/1
/lina.codes/2
/lina.codes/3
```

o layout `app/(wrapped)/[usuario]/[tela]/layout.tsx` deve permanecer montado e o componente da barra de progresso deve continuar na mesma arvore React.

A pagina `[tela]/page.tsx` deve alterar somente o conteudo da tela atual. Ela nao deve renderizar novamente o contêiner de progresso.

O comportamento pode ser validado observando que:

- o DOM da barra nao se perde;
- o estado interno da barra nao reinicia;
- a navegacao nao substitui o layout por uma estrutura de player diferente;
- a barra acompanha `tela` por um pequeno Client Component que usa `useParams`, sem remontar o componente.

O layout Server Component nao deve ser considerado a fonte exclusiva da tela ativa. Como layouts sao preservados entre paginas irmas, `params` recebidos pelo layout podem nao ser atualizados em todas as formas de navegacao. A tela ativa deve ser lida a partir da URL pelo hook `useParams` dentro do componente de progresso.

### 4.3.1 Atualizacao da barra com `useParams`

Criar `components/wrapped/story-progress.tsx` como Client Component:

```tsx
"use client";

import { useParams } from "next/navigation";
import { isValidStoryScreen } from "@/lib/routes";

export function StoryProgress({ total = 5 }: { total?: number }) {
  const params = useParams<{ tela: string }>();
  const tela = typeof params.tela === "string" ? params.tela : "1";

  const current = isValidStoryScreen(tela) ? Number(tela) : 1;

  return (
    <div aria-label={`Historia ${current} de ${total}`} className="story-progress" role="img">
      {Array.from({ length: total }, (_, index) => (
        <span
          className={`progress-segment${index + 1 <= current ? " progress-segment--active" : ""}`}
          key={index}
        />
      ))}
    </div>
  );
}
```

Consideracoes:

- `useParams` deve ser usado apenas no pequeno componente que precisa da tela atual;
- o layout pode continuar valido como conteudo persistente e estrutural;
- a pagina filha continua responsavel pelo conteudo da tela;
- o componente nao deve implementar navegação, timer ou estado de avancamento;
- o componente nao deve alterar o `params` do layout nem chamar `router.refresh()`.

### 4.3.2 Cache Components e Suspense

Com Cache Components habilitado, um Client Component que usa dados dinamicos da URL pode exigir um limite de Suspense durante o prerender, pois `useParams` pode depender de parametros que nao sao conhecidos no momento da renderizacao estatica.

Por isso, o layout deve envolver o componente de progresso em `Suspense`:

```tsx
import { Suspense } from "react";
import { StoryProgress } from "@/components/wrapped/story-progress";

<Suspense fallback={<div className="story-progress" aria-hidden="true" />}>
  <StoryProgress total={5} />
</Suspense>
```

Regras para este limite:

- o fallback deve preservar a estrutura visual da barra;
- nao deve usar dados externos;
- nao deve criar uma segunda barra permanente;
- nao deve envolver o layout inteiro se apenas o componente com `useParams` precisar da fronteira;
- a fronteira deve permanecer pequena e nao causar suspense desnecessario no conteudo das historias.

### 4.4 Metadados

`Metadata` define informacoes usadas pelo navegador e pelas redes sociais.

O layout raiz deve fornecer:

- titulo base;
- template para titulos de paginas filhas;
- descricao;
- idioma em `pt-BR`;
- configuracoes basicas de compartilhamento.

Metadados dinamicos por usuario ou por tela podem ser definidos em etapas posteriores. Nesta etapa, nao deve haver implementacao especulativa de Open Graph com dados reais ainda inexistentes.

### 4.5 Next Font

`Geist` e `Geist_Mono` devem continuar sendo carregadas por `next/font/google`, evitando dependencia de arquivos de fonte externos em tempo de execucao.

As variaveis CSS podem continuar sendo usadas no layout e nos estilos globais:

- `--font-geist-sans`;
- `--font-geist-mono`.

## 5. Escopo funcional

### 5.1 Layout raiz

No arquivo `app/layout.tsx`, revisar e manter:

- importacao do tipo `Metadata`;
- configuracao de Geist e Geist Mono;
- classe das variaveis das fontes no elemento `<html>`;
- atributo `lang="pt-BR"`;
- importacao de `app/globals.css`;
- renderizacao de `{children}` no elemento `<body>`.

O layout raiz nao deve conter conteudo visual exclusivo da home, da capa ou do player.

### 5.2 Metadados

O objeto `metadata` deve ser organizado de forma clara.

Configuracao desejada:

```ts
export const metadata: Metadata = {
  title: {
    default: "GitHub Wrapped",
    template: "%s | GitHub Wrapped",
  },
  description:
    "Uma retrospectiva visual das ideias, commits e historias que voce criou no GitHub.",
};
```

Se a versao instalada suportar metadados adicionais sem bibliotecas novas, podem ser configurados:

- `applicationName`;
- `category`;
- `authors`;

Nao sao obrigatorios nesta etapa:

- `metadataBase`;
- imagens remotas;
- metadados dinamicos por usuario;
- sitemap;
- manifest;
- Twitter Card.

### 5.3 Layout do player

Criar o layout `app/(wrapped)/[usuario]/[tela]/layout.tsx`.

Esse layout deve:

- receber `children` e `params`;
- manter a estrutura visual do player de Stories;
- possuir navegacao superior comum;
- renderizar uma unica instancia persistente da barra de progresso para as cinco telas;
- envolver o pequeno componente de progresso com `Suspense`;
- usar `useParams` no componente de progresso para atualizar a tela ativa;
- usar os `params` do layout apenas para dados do shell que sejam estaveis, como validacao ou identidade do usuario;
- renderizar a pagina filha no local correto;
- nao ler dados da API do GitHub;
- nao implementar timer ou avancamento automatico.

Estrutura conceitual:

```tsx
export default async function StoryLayout({
  children,
  params,
}: LayoutProps<"/(wrapped)/[usuario]/[tela]">) {
  const { usuario, tela } = await params;

  // Validar tela e renderizar o player persistente

  return (
    <main className="story-route-page">
      {/* navegacao comum */}
      <Suspense fallback={<div className="story-progress" aria-hidden="true" />}>
        <StoryProgress total={5} />
      </Suspense>
      <div className="story-route-player">{children}</div>
    </main>
  );
}
```

O uso exato de `LayoutProps` pode variar conforme a tipagem gerada pelo projeto Next.js. Mantenha o padrao compatível com `PageProps` ja utilizado nas paginas.

### 5.4 Remocao da barra duplicada

A barra de progresso atualmente pode existir dentro de `components/wrapped/story-player.tsx`.

Nesta etapa, ela deve ser movida para o layout persistente ou para um componente usado exclusivamente pelo layout.

O `StoryPlayer` nao deve renderizar outra barra de progresso quando usado dentro da rota de telas.

Para a preview visual da home, pode existir uma barra separada no componente de preview. Essa barra nao representa a instancia persistente das rotas `/[usuario]/[tela]` e nao precisa compartilhar estado com ela.

Os arquivos podem ser reorganizados da seguinte forma:

```text
components/wrapped/
  story-progress.tsx
  story-player.tsx
```

`story-progress.tsx` deve receber somente os dados necessarios:

- quantidade de telas.

Tipo sugerido:

```ts
type StoryProgressProps = {
  total: number;
};
```

Dentro do componente, a tela atual deve ser obtida com `useParams()`, nao recebida como prop atualizada pelo layout Server Component.

## 6. Arquivos diretamente relacionados

### 6.1 Revisar

- `app/layout.tsx`;
- `app/globals.css`;
- `app/(wrapped)/[usuario]/layout.tsx`;
- `app/(wrapped)/[usuario]/[tela]/page.tsx`;
- `components/wrapped/story-player.tsx`.

### 6.2 Criar

- `app/(wrapped)/[usuario]/[tela]/layout.tsx`;
- `components/wrapped/story-progress.tsx`.

Nao criar layouts especiais sem uso real apenas para demonstrar hierarquia.

## 7. Comportamento esperado

Ao acessar `/lina.codes/1`:

1. o layout raiz e renderizado;
2. o layout de usuario e renderizado;
3. o layout do player e renderizado;
4. a barra de progresso mostra uma etapa ativa;
5. a pagina filha renderiza o conteudo da tela 1.

Ao navegar para `/lina.codes/2`:

1. o layout raiz permanece montado;
2. o layout de usuario permanece montado;
3. o layout do player permanece montado;
4. a barra de progresso permanece montada;
5. apenas o conteudo da pagina filha e atualizado;
6. o progresso passa a indicar duas etapas como concluidas ou ativas conforme a regra visual definida.

O mesmo comportamento deve valer para as telas 3, 4 e 5.

## 8. Validacao da persistencia

Nao criar um identificador aleatorio com `crypto.randomUUID()` no inicializador de `useState` para provar persistencia. Esse valor seria gerado em contextos diferentes no servidor e no navegador e pode produzir divergencias durante a hidratacao.

A persistencia deve ser validada pelo React DevTools ou por outro metodo deterministico que nao altere o HTML hidratado:

1. abrir uma tela de Story;
2. abrir o React DevTools;
3. localizar a instancia de `StoryProgress`;
4. navegar para outra tela;
5. confirmar que a mesma instancia continua montada;
6. confirmar que o valor derivado de `useParams` muda e os segmentos atualizam;
7. confirmar que nao houve uma instancia nova na pagina filha.

Como alternativa segura, pode-se abrir o painel Elements e verificar que a barra continua no mesmo no do DOM enquanto os segmentos alteram suas classes. Nao usar UUID aleatorio, data/hora ou estado de servidor como identificador de hidratacao.

Nao usar `key` no layout ou no player para forcar remontagem durante a navegacao entre telas.

## 9. Estilizacao

Esta etapa deve preservar o CSS existente e mover apenas estilos relacionados a progress o layout.

Manter:

- proporcao vertical aproximada;
- largura maxima do player;
- barra de progresso no topo;
- contraste das etapas ativa e pendente;
- responsividade em mobile e desktop;
- `overflow-x: hidden`.

Evitar:

- envolver o player em cards convencionais;
- criar dois contêineres de progresso;
- alterar drasticamente o visual da Etapa 02;
- adicionar animações complexas que escondam problemas de remontagem;
- colocar estilos novos em inline style fora das propriedades dinamicas existentes.

## 10. Parametros e validacao

O layout e a pagina filha devem continuar lendo `params` como Promise no Next.js 16.

O layout pode validar o valor textual de `[tela]` para o shell da rota, mas a barra de progresso nao deve depender exclusivamente desse resultado.

O componente `StoryProgress` deve observar `useParams()` e tratar o parametro dinamico de forma segura.

Regras:

- valores `1` a `5` sao validos;
- outros valores devem levar ao comportamento de `notFound()` ja definido pela pagina;
- o numero da tela deve ser convertido com seguranca;
- o nome de usuario deve continuar normalizado;
- nao usar `parseInt` sem limite ou validacao previa.

O layout pode delegar a validacao a `isValidStoryScreen(tela)` ja existente em `lib/routes.ts`.

## 11. Requisitos técnicos

### Next.js

- manter App Router;
- manter layout raiz;
- usar layouts aninhados;
- usar `useParams` em um Client Component pequeno para sincronizar a barra;
- envolver o componente com `useParams` em `Suspense` quando exigido pelo prerender e pelos Cache Components;
- nao criar outro backend;
- nao criar rotas duplicadas;
- nao mudar URLs existentes;
- nao substituir layouts por componentes renderizados manualmente.

### React e TypeScript

- nao usar `any`;
- tipar props de layout e componentes;
- reutilizar tipos existentes;
- usar componentes Server por padrao;
- adicionar `'use client'` apenas se o componente precisar de estado ou efeitos futuros;
- preservar TypeScript estrito.

### Metadata

- usar `Metadata` de `next`;
- configurar titulo e descricao no layout raiz;
- nao adicionar metadados dinamicos sem dados reais.

### Next Font

- continuar usando `Geist` e `Geist_Mono`;
- nao instalar biblioteca de fontes adicional;
- manter fallbacks definidos no CSS.

## 12. Estados fora do escopo

Nao implementar nesta etapa:

- timer de progresso;
- avançar automaticamente;
- navegação por clique nas areas laterais;
- seta esquerda ou direita;
- `useRouter` no player;
- reacoes;
- compartilhamento real;
- carregamento de dados externos;
- Supabase;
- cache;
- Server Actions;
- API Routes;
- metricas reais;
- navegacao mobile especial;
- animacoes de transicao entre telas.

Esses comportamentos pertencem as Etapas 05, 08, 09 e posteriores.

## 13. Implementacao planejada

### Passo 1: Consolidar o layout raiz

- revisar `app/layout.tsx`;
- manter ou ajustar metadados;
- manter fontes;
- adicionar `title.template`;
- confirmar idioma e estilos globais.

### Passo 2: Criar o layout do player

- criar `app/(wrapped)/[usuario]/[tela]/layout.tsx`;
- receber parametros;
- validar a tela no shell da rota e delegar a leitura ativa da URL ao componente de progresso;
- envolver o componente `StoryProgress` em `Suspense`;
- renderizar navegacao comum e conteiner persistente.

### Passo 3: Separar a barra de progresso

- criar `story-progress.tsx` como Client Component;
- ler a tela atual com `useParams`;
- aplicar um fallback pequeno dentro de `Suspense`;
- remover a barra duplicada de `story-player.tsx`;
- manter somente uma barra nas rotas de Story.

### Passo 4: Atualizar a documentacao do README

- alterar a linha do Recurso 2 na tabela de `README.md`;
- indicar `app/layout.tsx`, `app/(wrapped)/[usuario]/layout.tsx`, `app/(wrapped)/[usuario]/[tela]/layout.tsx`, `components/wrapped/story-progress.tsx` e `app/globals.css`;
- incluir de forma breve que o layout de tela persiste e que a barra usa `useParams`;
- nao alterar as linhas das etapas futuras.

### Passo 5: Refatorar a pagina da tela

- manter `[tela]/page.tsx` responsavel pelo conteudo da tela;
- evitar renderizacao de estruturas de layout dentro da pagina;
- preservar previos de capa e Story da home.

### Passo 6: Validar a persistencia

- navegar entre todas as telas;
- confirmar que o layout nao remonta;
- conferir estado e DOM da barra;
- corrigir remount, duplicidade ou layout visual quebrado.

## 14. Criterios de aceite

A Etapa 04 estará concluída somente quando todos os itens forem verdadeiros:

- [ ] o layout raiz envolve todas as paginas;
- [ ] o elemento `<html>` esta configurado com `lang="pt-BR"`;
- [ ] `Metadata` esta definido no layout raiz;
- [ ] o titulo possui nome padrao ou template;
- [ ] Geist e Geist Mono continuam configuradas por `next/font`;
- [ ] existe um layout aninhado em `app/(wrapped)/[usuario]/[tela]/layout.tsx`;
- [ ] o layout do player envolve todas as telas;
- [ ] existe uma unica barra de progresso nas rotas de Story;
- [ ] o componente `StoryProgress` usa `useParams` para atualizar a tela ativa;
- [ ] o componente de progresso esta protegido por `Suspense` quando necessario para Cache Components;
- [ ] a barra nao remonta ao navegar entre telas consecutivas;
- [ ] o conteudo da pagina filha continua correto;
- [ ] a navegacao para Capa e compartilhamento continua funcionando;
- [ ] a tabela de recursos do `README.md` documenta o Recurso 2 e os arquivos correspondentes;
- [ ] nao foi implementado timer ou avancamento automatico;
- [ ] nao foram introduzidos dados ou chamadas externas;
- [ ] nao houve regressao visual em desktop ou mobile;
- [ ] nao ha erros de TypeScript;
- [ ] lint passa sem novos erros;
- [ ] build passa;
- [ ] servidor local responde sem erros;

## 15. Validacao

Executar na raiz do projeto:

```bash
npm run lint
npm run build
npm run dev
```

Validacoes manuais:

1. abrir `/lina.codes/1`;
2. confirmar que o layout, a barra e o conteudo carregam;
3. acessar `/lina.codes/2`;
4. confirmar que os mesmos segmentos de progresso continuam presentes;
5. navegar pelas telas 3, 4 e 5;
6. voltar a uma tela anterior;
7. abrir a capa e retornar ao player;
8. conferir o modal de compartilhamento;
9. abrir um viewport mobile;
10. abrir um viewport desktop;
11. verificar console do navegador e terminal;
12. confirmar que nenhuma fonte fica dependente de URL externa;
13. executar lint e build sem erros.

Validacoes recomendadas no React DevTools:

- localizar o componente `StoryProgress`;
- navegar entre telas;
- confirmar que o mesmo componente continua no estado atual;
- confirmar que nao existe uma segunda instancia na pagina filha.

## 16. Fluxo de trabalho da etapa

Antes da implementacao, o agente deve:

1. explicar os conceitos de layout raiz e layout aninhado;
2. explicar por que a barra pode permanecer montada;
3. explicar por que `useParams` e `Suspense` sao usados na barra;
4. listar os arquivos que serao alterados;
5. implementar somente o escopo desta especificacao;
6. explicar as decisoes sobre `metadata`, `next/font` e persistencia;
7. executar lint, build e testes manuais;
8. atualizar a tabela de recursos do `README.md`;
9. registrar o aprendizado no final de `PLANO.md`;
10. orientar a criacao do commit da Etapa 04.

Nao iniciar a Etapa 05 sem confirmacao explicita.

## 17. Registro esperado de aprendizagem

Ao concluir, atualizar a tabela de aprendizagem de [PLANO.md](./PLANO.md) com uma descricao curta que informe:

- o layout raiz configurado;
- como `metadata` e `next/font` foram organizados;
- como o layout aninhado do player foi criado;
- por que layouts persistem entre paginas irmas;
- como a barra de progresso deixou de remontar;
- quais validacoes foram executadas.

Exemplo de preenchimento apos a conclusao:

> Estruturei o layout raiz com metadados e fontes Geist/Geist Mono e criei um layout aninhado exclusivo para as telas do player. O layout do player permaneceu montado entre as rotas `/[usuario]/1` a `/[usuario]/5`, permitindo que a barra de progresso fosse preservada enquanto o conteudo da pagina filha era atualizado. Validei TypeScript, lint, build e navegacao em diferentes viewports.
