# SPEC-STEP-7.md - Etapa 07: Tratamento de Erros

## 1. Objetivo

Detalhar a implementação da **Etapa 07 - Tratamento de Erros (Recurso 5)** da aplicação GitHub Wrapped.

Ao final desta etapa, a aplicação deverá distinguir conteúdo inexistente de falhas inesperadas e apresentar estados claros, acessíveis e recuperáveis para ambos os casos.

Esta especificação cobre:

- página 404 personalizada;
- uso de `notFound()` para usuários e telas inexistentes;
- `error.tsx` como boundary de erro de segmento;
- botão **Tentar de novo**;
- classificação e tradução de falhas da API do GitHub;
- limites de requisições e mensagens específicas;
- prevenção de vazamento de detalhes técnicos ao usuário.

Esta etapa não implementa a integração real com o GitHub. Ela prepara os arquivos, limites e tipos necessários para que a Etapa 09 possa substituí-los por dados reais sem alterar a interface de erro.

## 2. Relação com o plano

Esta especificação deriva de [PLANO.md](./PLANO.md), especialmente da seção **ETAPA 07 - Tratamento de Erros (Recurso 5)**.

Atividades previstas:

- criar `not-found.tsx` personalizado;
- utilizar `notFound()` quando o usuário do GitHub não existir;
- criar `error.tsx`;
- implementar botão **Tentar de novo**;
- tratar falhas na comunicação com a API do GitHub;
- tratar limites de requisições da API.

## 3. Estado atual esperado

Antes da implementação, o projeto já deverá conter:

- Next.js 16.5.1 com App Router;
- React 19.3.1;
- TypeScript estrito;
- Cache Components habilitado;
- rotas da Home, Ranking, capa, Stories e compartilhamento;
- `loading.tsx` e limites `Suspense` da Etapa 06;
- dados fictícios centralizados em `lib/mock-data.ts`;
- `app/not-found.tsx` personalizado já existente;
- validação da tela 1–5 em `app/(wrapped)/[usuario]/[tela]/page.tsx`;
- normalização de usuário em `lib/mock-data.ts`.

As implementações das etapas anteriores devem ser preservadas. A Etapa 07 não deve remover loading states, layouts persistentes, navegação ou progressos já existentes.

## 4. Conceitos utilizados

### 4.1 `notFound()`

`notFound()` interrompe a renderização da rota e faz o App Router procurar o `not-found.tsx` mais próximo.

Ele deve ser usado para dados ou parâmetros que representam uma ausência, não para qualquer exceção inesperada.

Casos nesta etapa:

- nome vazio após normalização;
- usuário que não existe nos dados conhecidos da aplicação;
- tela dinâmica fora do intervalo 1–5;
- usuário inexistente na integração futura com o GitHub.

Exemplo:

```tsx
import { notFound } from "next/navigation";

const normalized = normalizeUsername(usuario);

if (!normalized || !isKnownUsername(normalized)) {
  notFound();
}
```

O usuário conhecido deve ser determinado pela fonte de dados real da etapa correspondente. Nesta etapa de dados mockados, a fonte é `knownWrappedUsernames`.

### 4.2 `not-found.tsx`

`not-found.tsx` representa conteúdo inexistente. Não é um boundary de erro e não deve exibir um botão de retry.

A página personalizada já existente pode ser mantida ou refinada, mas deve deixar claro que:

- a rota ou o conteúdo não foi encontrado;
- o usuário pode voltar à página inicial;
- usuários fictícios conhecidos podem ser usados para teste.

A página não deve mostrar objetos do erro, códigos internos ou mensagens da API.

### 4.3 `error.tsx`

`error.tsx` é um Error Boundary do App Router. Ele recebe:

- `error`;
- `reset`.

O componente deve ser um Client Component porque chama `reset()` em uma interação.

Exemplo estrutural:

```tsx
"use client";

export default function WrappedError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="site-shell error-page" role="alert">
      <p>Não foi possível carregar o Wrapped.</p>
      <button type="button" onClick={() => reset()}>
        Tentar de novo
      </button>
    </main>
  );
}
```

`reset()` tenta renderizar novamente o segmento. Ele não deve ser implementado como `window.location.reload()`.

### 4.4 Erro inesperado versus recurso ausente

Os dois casos precisam seguir caminhos diferentes:

| Situação | Mecanismo | Interface |
| --- | --- | --- |
| Rota ou usuário inexistente | `notFound()` | Página 404 personalizada |
| Tela fora de 1–5 | `notFound()` | Página 404 personalizada |
| Falha temporária de rede | `throw` ou retorno de erro tratado | `error.tsx` |
| Resposta inválida da API | erro tipado | `error.tsx` |
| Limite de requisições excedido | erro tipado com status 403/429 | estado específico, se possível |
| Falha de configuração interna | erro tipado | estado genérico seguro |

Não converter todas as falhas em 404. Um usuário pode não existir, mas uma API indisponível não significa que o usuário deixou de existir.

### 4.5 Falhas da API do GitHub

Na integração real futura, chamadas à API do GitHub podem produzir:

- falha de rede;
- timeout;
- resposta HTTP 404;
- resposta HTTP 403;
- status 429;
- resposta JSON inválida;
- falta de dados obrigatórios;
- erro de autenticação;
- limite de requisições excedido.

Somente o status 404 deve indicar que o usuário não existe no fluxo da aplicação. Os demais estados devem ser tratados como erros recuperáveis ou temporários.

Os detalhes técnicos não devem ser exibidos diretamente ao usuário. Em ambiente de desenvolvimento, `error.digest` ou logs podem ser usados apenas para diagnóstico.

Esta etapa não cria um cliente HTTP, uma classe de fetch ou uma integração real. Ela cria apenas uma função pequena e independente para demonstrar a classificação de respostas simuladas.

### 4.6 Revisão obrigatória da estrutura atual

Antes de alterar arquivos, o agente deverá conferir a estrutura atual da aplicação, incluindo:

- a existência de `app/not-found.tsx`;
- as páginas dinâmicas da capa e das Stories;
- as páginas de compartilhamento direta e interceptada;
- a presença de `loading.tsx` e limites `Suspense`;
- os estilos existentes em `app/globals.css`;
- os helpers de usuário em `lib/mock-data.ts`;
- o estado atual de navegação e layouts persistentes.

Essa revisão evita que a etapa sobrescreva arquivos já implementados ou antecipe responsabilidades das etapas futuras.

## 5. Escopo funcional

### 5.1 Página 404

Manter `app/not-found.tsx` como página global personalizada.

Ela deverá:

- identificar o estado como 404;
- usar a identidade visual já existente;
- informar que o usuário ou a tela não foi encontrado;
- oferecer link de retorno à Home;
- manter conteúdo responsivo em mobile e desktop;
- não expor stack traces;
- não usar o botão **Tentar de novo**, que é exclusivo de falhas recuperáveis.

Testes manualmente esperados:

- `/usuario-que-nao-existe`;
- `/lina.codes/99`;
- uma rota totalmente desconhecida;
- usuário conhecido e tela válida.

### 5.2 Uso de `notFound()` na capa

Em `app/(wrapped)/[usuario]/page.tsx`:

- normalizar o parâmetro;
- validar se o usuário pertence aos dados conhecidos desta etapa;
- chamar `notFound()` quando o usuário não existir nos mocks;
- remover a apresentação neutra de usuário desconhecido como se fosse um Wrapped válido.

Exemplo:

```tsx
if (!normalized || !isKnownUsername(normalized)) {
  notFound();
}
```

O `WrappedCover` não deverá criar dados fictícios para um usuário não encontrado.

### 5.3 Uso de `notFound()` nas telas

Em `app/(wrapped)/[usuario]/[tela]/page.tsx`:

- normalizar o usuário;
- validar o usuário conhecido;
- validar `tela` com `isValidStoryScreen`;
- chamar `notFound()` se a combinação não existir;
- somente depois obter `wrapped` e montar `StoryPlayer`.

Uma tela inválida não pode tentar calcular `previousPath` ou `nextPath`.

### 5.4 Uso de `notFound()` no compartilhamento

Se o usuário desconhecido chegar às páginas de compartilhamento:

- `app/(wrapped)/[usuario]/compartilhar/page.tsx` deve validar `normalized` e `isKnownUsername`;
- a rota interceptada `app/(wrapped)/[usuario]/@modal/(.)compartilhar/page.tsx` deve aplicar a mesma validação;
- as duas versões devem produzir o mesmo estado 404.

Esta etapa não deve criar uma validação independente em cada componente visual. A existência do usuário deve ser centralizada em `lib/mock-data.ts`.

### 5.5 Error Boundary global ou de segmento

Criar `app/error.tsx` no mínimo.

O boundary pode ser localizado em segmentos adicionais quando fizer sentido:

- `app/(wrapped)/[usuario]/error.tsx`;
- `app/(wrapped)/[usuario]/[tela]/error.tsx`;
- `app/(main)/ranking/error.tsx`.

Para manter a implementação simples, o projeto deve começar com o boundary global. Um boundary específico pode ser criado apenas se precisar preservar uma parte da interface ou fornecer uma mensagem mais contextual.

O boundary global deve:

- renderizar como Client Component;
- apresentar mensagem genérica e segura;
- registrar o erro em `console.error(error)` em desenvolvimento ou enviá-lo a um serviço futuro;
- possuir um único botão **Tentar de novo**;
- oferecer link de retorno à Home;
- manter semântica e contraste acessíveis.

`reset()` deve tentar novamente o segmento que falhou. Depois de uma falha persistente, a mesma mensagem pode reaparecer até o problema externo ser resolvido.

#### 5.5.1 Teste temporário do Error Boundary

Para demonstrar `app/error.tsx`, pode ser usada uma falha temporária controlada em um componente ou página.

O teste deve seguir esta sequência:

1. introduzir temporariamente uma condição que lance um erro;
2. abrir o trecho afetado no navegador;
3. confirmar que `app/error.tsx` aparece sem revelar stack trace ou detalhes técnicos;
4. clicar em **Tentar de novo**;
5. confirmar que `reset()` tenta renderizar novamente o segmento;
6. remover a condição temporária que provoca o erro;
7. clicar novamente em **Tentar de novo**, caso seja necessário;
8. confirmar que o conteúdo normal volta a ser exibido;
9. remover completamente o código e a constante usados apenas para o teste.

A falha temporária **não deve permanecer no projeto final**. Nenhuma rota de demonstração permanente, toggle de erro em produção ou condição artificial pode continuar ativa após a conclusão da etapa.

### 5.6 Botão Tentar de novo

O botão deve estar em `error.tsx`.

Requisitos:

- texto claro: **Tentar de novo**;
- `type="button"`;
- ação ligada diretamente a `reset`, por exemplo `onClick={() => reset()}`;
- ausência de `window.location.reload()` e de navegação completa;
- nenhum estado local é necessário para o retry;
- foco visível;
- recuperação testada após a remoção da falha temporária.

Não usar o mesmo botão em `not-found.tsx`.

### 5.7 Estilo da página de erro

Adicionar estilos em `app/globals.css` apenas se necessário.

A interface pode seguir o padrão visual existente:

- fundo escuro;
- card simples;
- erro textual legível;
- destaque visual discreto;
- botão primário;
- link secundário;
- layout mobile centralizado ou estável;
- `role="alert"` no container.

Não criar mais uma identidade visual incompatível com o restante da aplicação.

## 6. Tratamento preparado para a API

Nesta etapa não haverá autenticação nem fetch ao GitHub. O código real será integrado posteriormente.

### 6.1 Forma recomendada de erro tipado

Caso exista necessidade real de uma pequena abstração, criar em `lib/github-error-classifier.ts` uma união de tipos e uma função independente. Não criar um cliente de API, classes hierárquicas, biblioteca de fetch ou interceptadores.

Exemplo conceitual:

```ts
export type SimulatedGitHubErrorKind =
  | "network"
  | "not-found"
  | "rate-limit"
  | "invalid-response"
  | "unknown";

export type SimulatedGitHubResponse = {
  status?: number;
  headers?: Record<string, string>;
  networkError?: boolean;
  invalidResponse?: boolean;
};

export function classifySimulatedGitHubError(
  response: SimulatedGitHubResponse,
): SimulatedGitHubErrorKind {
  if (response.networkError) return "network";
  if (response.status === 404) return "not-found";
  if (response.status === 429) return "rate-limit";
  if (
    response.status === 403 &&
    response.headers?.["x-ratelimit-remaining"] === "0"
  ) {
    return "rate-limit";
  }
  if (response.invalidResponse) return "invalid-response";
  return "unknown";
}
```

A classificação deve ser testada somente com objetos simulados. Não deve haver `fetch`, `axios`, chamadas ao GitHub ou credenciais.

Casos mínimos do teste:

| Entrada simulada | Resultado esperado |
| --- | --- |
| `networkError: true` | `network` |
| `status: 404` | `not-found` |
| `status: 403`, `x-ratelimit-remaining: "0"` | `rate-limit` |
| `status: 429` | `rate-limit` |
| `invalidResponse: true` | `invalid-response` |
| objeto sem marca reconhecida | `unknown` |

### 6.2 Tratamento por tipo

O futuro adaptador da API deve traduzir respostas para os tipos acima.

Mensagens sugeridas:

| Tipo | Mensagem ao usuário |
| --- | --- |
| Rede | “Não foi possível conectar ao GitHub. Verifique sua conexão e tente novamente.” |
| Usuário não encontrado | usar `notFound()` e mostrar a página 404 |
| Limite excedido | “O limite de consultas do GitHub foi atingido. Aguarde um pouco antes de tentar novamente.” |
| Não autorizado | “Não foi possível autenticar a consulta ao GitHub. Tente novamente mais tarde.” |
| Resposta inválida | “O GitHub respondeu de forma inesperada. Tente novamente.” |
| Erro desconhecido | “Não foi possível carregar o Wrapped.” |

O texto não deve incluir token, headers, URL com credenciais ou corpo completo da resposta.

### 6.3 Limite de requisições

A Etapa 09 poderá identificar limite por status HTTP 429 ou por status 403 com cabeçalho `x-ratelimit-remaining: 0`.

O comportamento recomendado é:

- criar o erro tipado `rate-limit`;
- indicar que a consulta não é válida agora;
- evitar chamadas repetidas automaticamente;
- permitir retry manual;
- se disponível, informar uma data segura de nova tentativa sem expor dados técnicos desnecessários.

Não utilizar loop de retry automático. Não tentar aumentar o limite, contornar autenticação ou repetir indefinidamente.

## 7. Integração com os dados mockados

Para esta etapa, os erros podem ser preparados sem chamadas externas.

A lista de usuários conhecida deve continuar em `knownWrappedUsernames`.

Funções e páginas deverão usar:

- `normalizeUsername` para normalizar;
- `isKnownUsername` para confirmar existência;
- `getWrappedByUsername` apenas após a existência ser confirmada;
- `notFound` para ausências;
- `classifySimulatedGitHubError` apenas para demonstrar a classificação de respostas simuladas.

Não é necessário criar um botão que deliberadamente lance erro em produção. Testes podem usar:

- uma função mock que lança erro;
- uma rota controlada temporariamente;
- um componente que recebe uma falha em ambiente de desenvolvimento;
- a criação temporária de uma ramificação de teste removida antes do commit.

## 8. Arquivos diretamente relacionados

### Criar

- `app/error.tsx`;
- opcionalmente `lib/github-error-classifier.ts`;
- opcionalmente `app/(wrapped)/[usuario]/error.tsx` ou outro boundary local.

Não criar todos os boundaries possíveis sem uma necessidade demonstrada.

### Revisar

- `app/not-found.tsx`;
- `app/(wrapped)/[usuario]/page.tsx`;
- `app/(wrapped)/[usuario]/[tela]/page.tsx`;
- `app/(wrapped)/[usuario]/compartilhar/page.tsx`;
- `app/(wrapped)/[usuario]/@modal/(.)compartilhar/page.tsx`;
- `lib/mock-data.ts`;
- `lib/routes.ts`;
- `app/globals.css`;
- `README.md`;
- `docs/PLANO.md`.

Não alterar os contratos da Etapa 06 sem necessidade.

## 9. Implementação planejada

### Passo 1: Revisar estados de ausência

- confirmar os usuários conhecidos;
- confirmar validação de nomes;
- confirmar validação das telas 1–5;
- remover caminhos que tratam usuário desconhecido como Wrapped demonstrativo válido.

### Passo 2: Consolidar a página 404

- manter ou reforçar `app/not-found.tsx`;
- incluir retorno à Home;
- confirmar copy e responsividade;
- remover qualquer texto ou ação de retry.

### Passo 3: Aplicar `notFound()`

- aplicar na capa;
- aplicar no player;
- aplicar nas páginas de compartilhamento;
- garantir consistência entre rota direta e rota interceptada.

### Passo 4: Criar o boundary global

- criar `app/error.tsx`;
- marcar o componente como Client Component;
- receber `error` e `reset`;
- implementar interface segura;
- implementar **Tentar de novo**;
- incluir link de retorno à Home.

### Passo 5: Preparar erros da API

- definir um tipo pequeno e reutilizável somente se necessário;
- separar usuário inexistente de falha do serviço;
- documentar status 404 e limites 403/429;
- impedir vazamento de credenciais e detalhes internos.

### Passo 6: Revisar CSS

- estilizar a página de erro;
- preservar o shell atual;
- testar mobile e desktop;
- verificar foco, contraste e `prefers-reduced-motion`.

### Passo 7: Atualizar documentação

- atualizar o Recurso 5 em `README.md`;
- atualizar a linha da Etapa 07 em `docs/PLANO.md`;
- registrar testes reais e aprendizado;
- não marcar etapas futuras como concluídas.

## 10. Critérios de aceite

A Etapa 07 estará concluída somente quando todos os itens forem verdadeiros:

- [ ] existe `app/not-found.tsx` personalizado;
- [ ] `/usuario-inexistente` apresenta a página 404;
- [ ] `/lina.codes/99` apresenta a página 404;
- [ ] `notFound()` é chamado para usuário desconhecido;
- [ ] `notFound()` é chamado para tela inválida;
- [ ] usuários conhecidos continuam acessíveis;
- [ ] a rota compartilhada e a interceptada validam a existência da mesma forma;
- [ ] existe `app/error.tsx`;
- [ ] o error boundary é um Client Component e recebe `error` e `reset`;
- [ ] uma falha temporária demonstra separadamente o Error Boundary;
- [ ] existe um botão **Tentar de novo**;
- [ ] o retry usa `reset()` sem reload completo;
- [ ] o conteúdo normal volta após a remoção da falha temporária;
- [ ] o código da falha temporária foi removido antes da conclusão;
- [ ] não há retry na página 404;
- [ ] a função pequena classifica 404 como `not-found`;
- [ ] a função pequena classifica 403 com limite zerado como `rate-limit`;
- [ ] a função pequena classifica 429 como `rate-limit`;
- [ ] a função pequena classifica falha de rede como `network`;
- [ ] a função pequena classifica resposta inválida como `invalid-response`;
- [ ] a função pequena classifica entrada desconhecida como `unknown`;
- [ ] status 404 da API futura será tratado como inexistência;
- [ ] status 429 é identificado como limite de requisições;
- [ ] status 403 com limite zerado pode ser identificado como limite;
- [ ] detalhes técnicos não aparecem na interface;
- [ ] não há vazamento de token, header ou credencial;
- [ ] não há retry automático em loop;
- [ ] loading e navegação das etapas anteriores continuam funcionando;
- [ ] não houve integração real com o GitHub;
- [ ] não houve integração com Supabase;
- [ ] lint passa;
- [ ] build passa;
- [ ] servidor local responde sem erros;
- [ ] 404, error state e retry foram conferidos no navegador.

## 11. Validação

Executar na raiz do projeto:

```bash
npm run lint
npm run build
npm run dev
```

Validações manuais:

1. abrir `/lina.codes/1`;
2. confirmar que o usuário conhecido continua funcionando;
3. abrir `/usuario-inexistente`;
4. confirmar a página 404 personalizada;
5. confirmar o link de retorno à Home;
6. abrir `/lina.codes/99`;
7. confirmar que a tela inválida não renderiza o player;
8. abrir `/lina.codes/compartilhar` diretamente;
9. confirmar o compartilhamento válido;
10. abrir `/usuario-inexistente/compartilhar`;
11. confirmar a página 404;
12. disparar temporariamente um erro em um componente ou página;
13. confirmar a mensagem segura em `error.tsx`;
14. clicar em **Tentar de novo**;
15. confirmar que `reset()` tenta novamente o segmento;
16. enquanto a falha estiver ativa, confirmar que o retry não esconde permanentemente o erro;
17. remover a falha temporária;
18. clicar novamente em **Tentar de novo** ou confirmar o retry após a remoção;
19. confirmar que o conteúdo original foi recuperado;
20. revisar o diff e remover qualquer código usado apenas para induzir o erro;
21. testar classificações simuladas para 404, 403 com limite zerado, 429, rede, resposta inválida e desconhecido;
22. confirmar que não houve requisição real ao GitHub;
23. testar em mobile e desktop;
24. verificar console, foco e semântica;
25. confirmar que nenhuma credencial ou detalhe técnico aparece na interface.

## 12. Fora do escopo

Nesta etapa não implementar:

- fetch real à API do GitHub;
- autenticação OAuth;
- armazenamento de token no cliente;
- API Routes;
- Server Actions;
- banco de dados;
- Supabase;
- cache de resultados;
- revalidação;
- métricas ou visualizações persistidas;
- retry automático infinito;
- formulário com autocomplete externo;
- fallback visual que transforme erro em usuário demo;
- downloads ou geração de imagem;
- funcionalidades das Etapas 08–15.

Testes de erro devem ser localizados e não alterar o comportamento padrão da aplicação em produção.

## 13. Fluxo de trabalho da etapa

Antes da implementação, o agente deverá:

1. explicar a diferença entre ausência e erro inesperado;
2. explicar o funcionamento de `notFound()` e `error.tsx`;
3. explicar por que `reset()` é preferível a um reload;
4. listar os arquivos que serão alterados;
5. implementar somente o escopo desta especificação;
6. preservar os dados mockados e a hierarquia de rotas;
7. executar lint, build e testes manuais;
8. atualizar o Recurso 5 no `README.md`;
9. registrar o aprendizado em `docs/PLANO.md`;
10. orientar a criação do commit da Etapa 07;
11. aguardar confirmação antes de iniciar a Etapa 08.

## 14. Registro esperado de aprendizagem

Ao concluir, atualizar a linha da Etapa 07 em [PLANO.md](./PLANO.md) com um único parágrafo na coluna **Aprendizado**.

O parágrafo deverá responder a todas estas perguntas:

- **O que foi desenvolvido?** Descrever os estados 404, Error Boundary e retry que realmente foram implementados.
- **Qual recurso do Next.js foi utilizado?** Nomear `notFound()`, `not-found.tsx` e `error.tsx`, conforme aplicável.
- **Como esse recurso funciona?** Explicar brevemente como o App Router seleciona a página 404 e como o boundary captura e permite tentar novamente um segmento.
- **Qual foi a principal dificuldade?** Registrar apenas uma dificuldade que tenha sido observada durante a implementação ou validação.
- **O que consegui compreender?** Registrar o aprendizado concreto sobre ausência, falha inesperada, retry e recuperação.

Incluir no mesmo parágrafo quais validações relevantes foram realizadas. Não deixar o campo como "A preencher". Não inventar dificuldades, recursos ou resultados que não tenham sido verificados.
