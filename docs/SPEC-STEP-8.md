# SPEC-STEP-8.md - Etapa 08: Server Components

## 1. Objetivo

Detalhar a implementação da **Etapa 08 - Server Components (Recurso 6)** da aplicação GitHub Wrapped.

Ao final desta etapa, a aplicação deverá separar claramente a renderização e a obtenção de dados no servidor da interatividade executada no navegador.

Esta especificação cobre:

- busca de dados em Server Components;
- uso mínimo e justificável de `'use client'`;
- composição de Server Components e Client Components;
- os três limites interativos previstos no Recurso 6;
- reações locais de fogo, palmas e uau;
- o formulário da página inicial;
- validação da fronteira entre servidor e cliente;
- prevenção de exposição de segredos e dados técnicos ao navegador;
- preservação das funcionalidades já implementadas nas etapas anteriores.

Esta etapa não implementa integração real com o GitHub, Server Actions, API Routes, banco de dados nem persistência de reações. Esses assuntos pertencem às etapas seguintes.

## 2. Relação com o plano

Esta especificação deriva de [PLANO.md](./PLANO.md), especialmente da seção **ETAPA 08 - Server Components (Recurso 6)**.

Atividades previstas:

- manter buscas de dados em Server Components;
- usar `'use client'` somente onde houver necessidade de interação;
- implementar o player como Client Component;
- implementar as reações como Client Component;
- implementar o formulário como Client Component;
- evitar transformar componentes inteiros em Client Components sem necessidade.

Neste documento, "os três limites clientes previstos" refere-se ao player das Stories, ao componente de reações e ao formulário da Home.

Componentes auxiliares já existentes podem permanecer em limites clientes próprios quando utilizarem hooks ou APIs do navegador. Isso não amplia a quantidade de funcionalidades convertidas em clientes e não exige transformar páginas ou layouts inteiros.

## 3. Estado atual esperado

Antes da implementação, o projeto já deverá conter:

- Next.js 16.5.1 com App Router;
- React 19.3.1;
- TypeScript estrito;
- Cache Components habilitado;
- rotas da Home, Ranking, capa, Stories e compartilhamento;
- dados fictícios centralizados em `lib/mock-data.ts`;
- layouts persistentes do Wrapped;
- `loading.tsx` e limites `Suspense`;
- `notFound()` e `error.tsx`;
- navegação por URL já implementada;
- o player com timer, teclado e navegação entre telas;
- o formulário da Home com estado local;
- o modal e o diálogo de compartilhamento já separados em componentes cliente.

As implementações das etapas anteriores devem ser preservadas. A Etapa 08 não deve remover rotas, layouts persistentes, estados de carregamento, tratamento de erros ou navegação.

## 4. Modelos de componente

### 4.1 Server Components

Por padrão, todos os componentes do App Router são Server Components. Eles podem:

- ler dados por funções assíncronas ou síncronas;
- resolver `params`;
- validar usuários e telas;
- calcular caminhos;
- montar layouts e páginas;
- passar dados serializáveis para Client Components;
- executar composição de componentes que não precisam de estado no navegador.

Nesta etapa, são candidatos naturais a Server Components:

- `app/(main)/page.tsx`;
- `app/(main)/ranking/page.tsx`;
- `app/(wrapped)/[usuario]/page.tsx`;
- `app/(wrapped)/[usuario]/[tela]/page.tsx`;
- `app/(wrapped)/[usuario]/layout.tsx`;
- layouts, seções estáticas e componentes de apresentação sem eventos;
- componentes assíncronos de leitura no Ranking;
- `WrappedCover`;
- `PopularWrappeds`;
- `PopularWrappedCard`.

As buscas futuras devem permanecer em Server Components ou em módulos acessados por eles. Elas não devem ser iniciadas diretamente por componentes marcados com `'use client'`.

### 4.2 Client Components

Um Client Component deve ser utilizado somente quando o componente precisa de pelo menos uma das capacidades a seguir:

- `useState`, `useReducer` ou outro estado do React;
- `useEffect` ou listeners de eventos;
- `useRouter`, `usePathname` ou hooks baseados no navegador;
- handlers como `onClick`, `onSubmit` e `onChange`;
- APIs do navegador, como `navigator.clipboard`, `navigator.share`, `localStorage` ou `window`;
- interações de foco, teclado, timer ou animação.

Nesta etapa, são candidatos naturais a Client Components:

- `GithubUserForm`;
- `StoryPlayer`;
- o componente ou botão de reações;
- componentes auxiliares já necessários para a navegação e o compartilhamento existentes;
- a exceção exigida pelo framework em `app/error.tsx`.

Não marcar uma página inteira como cliente apenas porque ela usa um único componente interativo. Preferir delimitar o menor limite cliente necessário e manter o restante da página no servidor.

Os componentes auxiliares não devem ser convertidos em pais grandes nem transformar páginas inteiras em clientes. Cada diretiva existente deve ser justificada por um hook ou API necessária naquele componente.

## 5. Fluxo de dados

### 5.1 Dados preparados pelo servidor

A página ou um componente servidor deverá:

1. resolver `params` quando necessário;
2. normalizar o usuário;
3. validar a existência do usuário;
4. validar a tela;
5. obter os dados fictícios;
6. calcular URLs anteriores e próximas;
7. renderizar o layout ou a página;
8. passar somente dados necessários e serializáveis ao componente cliente.

Exemplo de composição:

```tsx
export default async function StoryPage({
  params,
}: {
  params: Promise<{ usuario: string; tela: string }>;
}) {
  const { usuario, tela } = await params;
  const wrapped = await getWrappedForPage(usuario, tela);

  return (
    <StoryPlayer
      wrapped={wrapped}
      screen={Number(tela)}
      previousPath={previousPath}
      nextPath={nextPath}
    />
  );
}
```

O exemplo não exige que `StoryPage` use `'use client'`. A página continua no servidor e envia os resultados serializados ao player.

### 5.2 Dados permitidos nas props

Props entre Server Components e Client Components podem conter:

- strings;
- números;
- booleanos;
- arrays;
- objetos de dados simples;
- `ReactNode` em casos já suportados pelo limite, desde que os componentes sejam renderizáveis e compostos corretamente.

Não enviar ao cliente:

- instâncias de classes internas;
- funções que dependam de execução exclusiva no servidor;
- credenciais;
- tokens;
- variáveis de ambiente secretas;
- respostas HTTP completas;
- detalhes de exceções do servidor;
- objetos não serializáveis.

### 5.3 Mock data nesta etapa

Os dados desta etapa continuarão centralizados em `lib/mock-data.ts`.

As funções de ranking já podem ser async e devem continuar sendo chamadas por componentes servidor assíncronos. `getWrappedByUsername` e `getStoryData` podem continuar sendo funções síncronas enquanto forem a única fonte mockada usada pela interface.

Esta etapa não deve introduzir fetch direto da API do GitHub no browser.

## 6. Implementação do player

### 6.1 Player como Client Component

Manter `components/wrapped/story-player.tsx` como um Client Component.

Ele deve continuar responsável apenas pela interatividade:

- timer de avanço automático;
- navegação por setas do teclado;
- prevenção de múltiplas navegações iniciadas simultaneamente;
- limpeza de listeners e timers no unmount;
- navegação imperativa por `useRouter`;
- navegação declarativa pelos `Link`;
- feedback visual e interação local da interface.

O player não deve consultar a API do GitHub, ler credenciais, validar usuários contra o banco ou executar Server Actions nesta etapa.

O dados da história e os destinos válidos continuam sendo preparados pelo servidor e recebidos pelas props.

### 6.2 Uso de hooks no player

`useRouter` deve continuar sendo usado apenas para comportamento imperativo:

- timer;
- teclas de navegação;
- prevenção de navegação concorrente.

Os controles visuais devem continuar usando `Link`.

O efeito deve limpar:

- o `setTimeout`;
- o listener de `keydown`;
- navegações pendentes ao desmontar ou trocar de tela.

O timer não deve ser criado na prévia estática da Home.

### 6.3 Limites mínimos

Se uma parte da apresentação do player não exigir estado ou hooks, ela pode ser extraída em um componente servidor ou em um componente comum sem diretiva.

A reorganização não deve mover `StoryPlayer` inteiro para o servidor nem criar um componente cliente pai que envolva toda a árvore visual sem necessidade.

## 7. Implementação das reações

### 7.1 Componente cliente dedicado

Criar ou manter um componente interativo pequeno, como `components/wrapped/story-reactions.tsx`, com `'use client'`.

Ele deve receber do servidor dados serializáveis, por exemplo:

```tsx
type StoryReactionsProps = {
  username: string;
  initialCounts: {
    fire: number;
    clap: number;
    wow: number;
  };
};
```

O componente deve implementar exatamente os três tipos previstos no projeto:

- fogo;
- palmas;
- uau.

Ele deve manter apenas o estado local necessário:

- uma reação selecionada ou nenhuma;
- os contadores visuais derivados da reação selecionada;
- feedback acessível para leitores de tela.

Comportamento previsto:

- o visitante pode ativar fogo, palmas ou uau;
- ativar uma opção que já está selecionada desativa essa reação;
- selecionar outra opção troca a reação ativa;
- o contador da reação ativa aumenta visualmente em uma unidade;
- os contadores das opções não selecionadas não são alterados;
- o estado não é enviado ao servidor;
- trocar de tela ou recarregar pode reiniciar o estado.

Exemplo estrutural:

```tsx
"use client";

import { useState } from "react";

export function StoryReactions({
  initialCounts,
}: StoryReactionsProps) {
  const [selected, setSelected] = useState<
    "fire" | "clap" | "wow" | null
  >(null);

  function toggleReaction(type: "fire" | "clap" | "wow") {
    setSelected((current) => (current === type ? null : type));
  }

  return (
    <div aria-label="Reações">
      {(["fire", "clap", "wow"] as const).map((type) => (
        <button
          aria-pressed={selected === type}
          key={type}
          onClick={() => toggleReaction(type)}
          type="button"
        >
          {initialCounts[type] + (selected === type ? 1 : 0)}
        </button>
      ))}
    </div>
  );
}
```

O exemplo é local. Nesta etapa, trocar de tela ou recarregar pode reiniciar o estado, pois não existe persistência.

### 7.2 Responsabilidade da página servidor

A página servidor deve fornecer o Wrapped e contagens iniciais fictícias para as três opções. Ela não precisa conter o estado da reação.

Os valores podem continuar vindo de dados mockados já existentes ou de uma estrutura pequena adicionada a `lib/mock-data.ts`, somente se necessária ao componente. Não criar um cliente HTTP ou uma abstração genérica apenas para esta demonstração.

Não haverá integração com banco, API, Server Action ou persistência nesta etapa. A implementação futura poderá substituir os dados iniciais mockados e adicionar persistência na Etapa 11 ou na etapa correspondente do plano.

### 7.3 Localização das reações

As reações devem ser colocadas sem substituir a navegação nem interferir no timer.

O componente pode aparecer:

- dentro de uma tela do Story;
- no compartilhamento;
- em uma área fixa entre os controles;

desde que não cubra os controles por desktop ou mobile e não capture as setas do teclado.

O botão deve informar seu estado por `aria-pressed` e uma região `aria-live` ou texto visível claro.

## 8. Implementação do formulário

Manter `components/home/github-user-form.tsx` como Client Component.

Ele deve continuar responsável por:

- capturar o valor digitado;
- validar se o campo está vazio;
- atualizar mensagens de feedback;
- atualizar `aria-invalid`;
- navegar para a capa após envio válido.

Não iniciar busca da API do GitHub no submit. O parâmetro enviado deve ser normalizado pelo App Router e validado pela página servidor da capa.

A página Home deverá continuar sendo um Server Component. Ela pode renderizar `GithubUserForm`, mas não precisa adquirir estado para o formulário.

Exemplo de composição:

```tsx
export default function HomePage() {
  return (
    <main>
      <GithubUserForm />
    </main>
  );
}
```

## 9. Compartilhamento e modal

`ShareDialog` e `Modal` são funcionalidades já implementadas e interativas. Eles devem permanecer em Client Components porque usam hooks, APIs do navegador, estado, efeitos ou handlers.

`ShareDialog` pode:

- usar `useRouter` e `usePathname`;
- acessar `navigator.clipboard`;
- acessar `navigator.share`;
- manter o feedback de cópia ou compartilhamento.

A página servidor correspondente deve:

- validar o usuário;
- obter os dados do Wrapped;
- renderizar `ShareDialog` com dados serializáveis;
- decidir entre página direta e versão interceptada.

A página interceptada pode continuar usando `ShareDialog` em modo modal, mas não deve transformar todo o layout compartilhado em uma árvore cliente.

Esses componentes são auxiliares da funcionalidade de compartilhamento já existente. Não são um quarto limite principal de dados nem justificam mover as páginas do Wrapped para o cliente.

## 10. Separação de responsabilidades

| Responsabilidade | Tipo de componente |
| --- | --- |
| Resolver `params` e validar usuário/tela | Server Component |
| Ler dados mockados ou futuros dados do servidor | Server Component |
| Calcular URLs anteriores e próximas | Server Component |
| Compor layouts e seções estáticas | Server Component |
| Listas do Ranking | Server Component assíncrono |
| Formulário da Home | Client Component |
| Timer e teclado do player | Client Component |
| Botões anterior/próximo com `Link` | Pode permanecer no componente cliente existente |
| Reações locais | Client Component pequeno |
| Copiar ou compartilhar link | Client Component |
| Modal e fechamento | Client Component |
| Progressos derivados da URL | Pode continuar como Client Component |
| `StoryRouteShell` e `StoryProgress` | Client Components auxiliares necessários pelos hooks atuais |
| `app/error.tsx` | Client Component exigido pelo framework para receber `reset()` |

## 11. Segurança e dados sensíveis

Nenhum segredo deve ser enviado ao navegador.

Nesta etapa:

- não adicionar tokens do GitHub no código cliente;
- não adicionar credenciais do Supabase no browser;
- não criar `NEXT_PUBLIC_*` para dados privados;
- não registrar respostas completas da API no console no navegador;
- não expor logs técnicos na interface;
- não usar `process.env` em componentes cliente para valores privados;
- não depender de dados vindos do navegador para decidir que o usuário existe.

Os componentes cliente podem receber dados públicos necessários à UI. Validações de acesso, existência e origem dos dados devem ocorrer no servidor.

O mesmo princípio deve ser aplicado às variáveis futuras:

- token do GitHub: servidor;
- connection string: servidor;
- service role key: servidor;
- dados públicos de UI: podem ser enviados por props;
- valores necessários à navegação: podem ser enviados por props.

## 12. Uso de `'use client'`

Cada arquivo com `'use client'` deve justificar sua diretiva por interatividade real.

As diretivas dos três limites principais serão mantidas em:

- `components/home/github-user-form.tsx`;
- `components/wrapped/story-player.tsx`;
- componente novo de reações, por exemplo `components/wrapped/story-reactions.tsx`.

Diretivas auxiliares já existentes serão mantidas porque cada componente depende diretamente do navegador ou do Next.js:

- `components/wrapped/story-progress.tsx`, por `useParams`;
- `components/wrapped/story-route-shell.tsx`, por `useSelectedLayoutSegment`;
- `components/wrapped/share-dialog.tsx`, por `useRouter`, `usePathname` e APIs de compartilhamento;
- `components/ui/modal.tsx`, por `useEffect`, listeners e gerenciamento de foco;
- `app/error.tsx`, por `reset()` e pela exigência do Next.js de que um Error Boundary seja Client Component.

Os componentes auxiliares podem compor os três limites principais ou continuar como limites próprios pequenos. Eles não devem transformar páginas inteiras em clientes e não constituem buscas adicionais de dados no navegador.

Não adicionar `'use client'` a:

- páginas de dados;
- layouts sem estado;
- componentes puramente visuais;
- componentes que apenas repassam props;
- módulos utilitários;
- `lib/mock-data.ts`;
- `lib/routes.ts`.

`app/error.tsx` já é um componente cliente por depender de `reset()` e continuará sendo exceção necessária.

## 13. Plano de execução

### 13.1 Revisar os limites existentes

Antes de alterar arquivos, o agente deverá:

- listar todos os componentes marcados com `'use client'`;
- conferir quais arquivos são pages e layouts;
- confirmar quais componentes usam hooks ou APIs do navegador;
- identificar componentes que poderiam ser extraídos do limite cliente;
- verificar os dados fictícios disponíveis;
- revisar os testes manuais existentes no navegador.

### 13.2 Consolidar a busca no servidor

Em pages e componentes servidor:

- resolver `params`;
- normalizar usuários;
- validar usuários conhecidos;
- validar telas;
- obter dados da função mockada adequada;
- calcular caminhos;
- evitar fetch ou hooks no cliente.

O Ranking deverá continuar com a leitura independente de cada seção em seus próprios Server Components assíncronos.

### 13.3 Manter o player como limite cliente

O agente deverá preservar o player já implementado e confirmar que ele continua limitado às necessidades interativas.

Não duplicar o timer, o listener ou a navegação em múltiplos componentes.

Não converter `StoryContent` em um Client Component só para passar dados ao player.

### 13.4 Implementar reações locais

Criar um componente pequeno e dedicado:

- usar estado local;
- receber contagem inicial por props;
- permitir ativar e desativar a reação;
- atualizar o contador visual;
- informar o estado com `aria-pressed`;
- não persistir dados sem uma API ou Server Action futura.

Adicionar o componente à área apropriada da Story ou a outra superfície já definida no projeto.

Se não houver uma superfície visual preparada, o componente não deve ser colocado como elemento flutuante sem uma alteração correspondente no CSS.

### 13.5 Preservar o formulário cliente

O formulário continuará sendo o único responsável pela validação vazia e pela navegação local da Home.

Após a implementação, o componente não deve buscar dados diretamente. A rota de destino deve validar o usuário no servidor.

### 13.6 Revisar compartilhamento e modal

Confirmar que os componentes cliente permanecem restritos a:

- estados de feedback;
- clipboard ou Web Share;
- navegação de fechamento;
- gerenciamento de acessibilidade do modal.

Os dados exibidos devem continuar chegando da página servidor.

## 14. Critérios de aceitação

### 14.1 Buscas de dados

- [ ] páginas e componentes servidores obtêm os dados simulados necessários;
- [ ] o Ranking continua obtendo suas duas listas em Server Components assíncronos;
- [ ] nenhum componente cliente inicia fetch, busca da API do GitHub ou leitura externa;
- [ ] nenhuma integração real substitui os dados mockados nesta etapa;
- [ ] os componentes clientes recebem apenas os dados necessários à interface.

### 14.2 Páginas e layouts servidor

- [ ] páginas e layouts que não precisam interagir continuam sendo Server Components;
- [ ] `StoryContent` continua sem exigir `'use client'`;
- [ ] `WrappedCover`, listagens e componentes puramente visuais permanecem no servidor;
- [ ] não há páginas inteiras marcadas como cliente sem necessidade;
- [ ] layouts persistentes e navegação continuam na hierarquia já corrigida.

### 14.3 Limites clientes

- [ ] `GithubUserForm` permanece como limite cliente do formulário;
- [ ] `StoryPlayer` permanece como limite cliente do player;
- [ ] reações são implementadas em um limite cliente dedicado;
- [ ] `StoryProgress` e `StoryRouteShell` permanecem em limites auxiliares justificados por seus hooks;
- [ ] `ShareDialog` e `Modal` permanecem em limites auxiliares necessários ao compartilhamento;
- [ ] `app/error.tsx` permanece como Client Component exigido pelo framework;
- [ ] os limites cliente recebem apenas props serializáveis;
- [ ] componentes auxiliares não ampliam desnecessariamente a fronteira cliente.

### 14.4 Comportamento esperado

- [ ] o player continua funcionando por timer;
- [ ] setas esquerda e direita continuam funcionando;
- [ ] links anterior e próximo continuam válidos;
- [ ] o formulário continua validando campo vazio;
- [ ] um usuário válido navega corretamente;
- [ ] fogo, palmas e uau podem ser ativadas e desativadas;
- [ ] trocar a reação ativa atualiza visualmente os contadores locais;
- [ ] os contadores não persistem após trocar de tela ou recarregar;
- [ ] copiar e compartilhar continuam funcionando;
- [ ] o modal continua fechando pela navegação, pelo botão, pela tecla Escape ou pelo clique externo existente.

### 14.5 Segurança e regressões

- [ ] nenhum segredo aparece em componentes cliente;
- [ ] nenhuma variável privada é exposta por `NEXT_PUBLIC_*`;
- [ ] nenhuma credencial é usada no código do navegador;
- [ ] dados sensíveis não são enviados por props;
- [ ] a interface não mostra detalhes internos de exceções;
- [ ] nenhuma busca real da API do GitHub ocorre no client;
- [ ] loading, streaming, 404, error, layouts persistentes e navegação das etapas anteriores continuam funcionando;
- [ ] não há timers, listeners ou estados duplicados.

## 15. Validação

### 15.1 Automática

Executar, no mínimo:

```powershell
npm run lint
npm run build
```

Os dois comandos devem terminar sem erros.

Quando houver testes no projeto, executar também o menor conjunto que cobrir:

- validação do formulário;
- navegação da capa;
- timer e teclado do player;
- reação local;
- compartilhamento;
- respostas de página 404 e erro.

Não criar testes que apenas verifiquem constantes ou que dependam de credenciais externas.

### 15.2 Inspeção de composição

Conferir o código por busca por:

- diretivas `'use client'`;
- usos de hooks;
- APIs `window`, `navigator` e `document`;
- chamadas futuras ou atuais à API do GitHub;
- variáveis de ambiente;
- busca de dados em componentes cliente.

Também confirmar que os únicos componentes que iniciam ou mantêm interações diretamente são o player, o formulário, o componente de reações e os auxiliares já necessários de navegação, compartilhamento e erro.

O resultado esperado é uma fronteira clara:

- servidor prepara dados;
- cliente executa interação;
- dados trafegam por props serializáveis;
- nenhuma credencial atravessa essa fronteira.

### 15.3 Teste manual

No navegador, conferir:

- Home carrega normalmente;
- formulário vazio mostra feedback;
- formulário válido navega para `/[usuario]`;
- capa conhecida carrega pelo servidor;
- capa, transição e Stories continuam corretas;
- timer avança sem duplicar navegação;
- setas esquerda e direita funcionam;
- reação ativa e desativa visualmente;
- contador local reage sem reload;
- botão de copiar funciona em ambiente compatível;
- Web Share ou fallback de clipboard apresenta feedback;
- modal de compartilhamento fecha corretamente;
- usuário inexistente continua sendo 404;
- páginas inválidas continuam mostrando o boundary adequado;
- mobile e desktop não apresentam overflow provocado pelos novos controles.

## 16. Fora do escopo

Esta etapa não inclui:

- autenticação do GitHub;
- token OAuth;
- fetch real da API do GitHub;
- consulta a bancos de dados;
- Supabase no navegador;
- persistência de reações;
- Server Actions;
- API Routes;
- cache explícito;
- revalidação;
- contagens reais de visualização;
- login de usuário;
- publicação em redes sociais.

Esses assuntos serão introduzidos nas etapas posteriores e devem ser implementados por fluxos próprios no servidor.

## 17. Resultado esperado

Ao concluir a etapa:

- a aplicação terá dados preparados por Server Components;
- o cliente conterá apenas interações necessárias;
- o player continuará interativo;
- o formulário continuará responsivo;
- as reações terão estado local demonstrável;
- o compartilhamento continuará utilizando APIs do navegador;
- layouts e páginas não serão transformados desnecessariamente em componentes cliente;
- nenhum segredo será exposto;
- o projeto continuará funcionando com lint e build limpos.

## 18. Atualização de documentação

A implementação da etapa deverá atualizar `README.md` e `docs/PLANO.md`.

No `README.md`, a seção de recursos da Etapa 08 deverá registrar:

- a separação entre Server Components e Client Components;
- os três limites interativos principais;
- as reações locais de fogo, palmas e uau;
- a ausência de busca real no GitHub e de persistência nesta etapa;
- a forma de testar player, formulário, reações, compartilhamento e modal.

No campo Aprendizado da etapa 08 em `docs/PLANO.md`, a descrição deverá responder às cinco perguntas:

1. o que foi desenvolvido;
2. qual recurso do Next.js foi utilizado;
3. como esse recurso funciona;
4. qual foi a principal dificuldade;
5. o que consegui compreender.

O registro deve ser preenchido somente depois da implementação e das validações, sem inventar dificuldades ou aprendizados. Enquanto não houver uma confirmação real de implementação e teste, o status da etapa deve permanecer pendente.
