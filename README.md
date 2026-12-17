Este projeto é uma aplicação Next.js 16 desenvolvida com App Router, TypeScript e Tailwind CSS.
Nesta etapa, as rotas utilizam dados mockados; não há integração real com a API do GitHub.

## Executar

```bash
npm run dev
```

Abra `http://localhost:3000`.

## Testar as rotas da Etapa 03

- `/`: página inicial.
- `/ranking`: ranking fictício.
- `/<usuario>`: capa dinâmica, por exemplo `/lina.codes`.
- `/<usuario>/<tela>`: histórias de `1` a `5`, por exemplo `/lina.codes/1`.
- `/lina.codes/99`: tela inválida; deve renderizar o estado 404.

## Testar os estados da Etapa 07

- `/usuario-inexistente`: usuário inexistente; deve renderizar a página 404 personalizada.
- `/lina.codes/99`: tela inválida; deve renderizar a página 404 personalizada.
- `/rota-desconhecida`: rota desconhecida; deve renderizar a página 404 personalizada.
- `/lina.codes/compartilhar`: compartilhamento conhecido; deve renderizar a versão completa.
- `/usuario-inexistente/compartilhar`: compartilhamento inexistente; deve renderizar a página 404.

Falhas inesperadas são exibidas pelo Error Boundary global em `app/error.tsx`. A interface não mostra detalhes técnicos e oferece o botão “Tentar de novo”, que usa `reset()` sem recarregar a página inteira.

Para testar o compartilhamento:

1. Clique em Compartilhar durante a navegação pela capa ou pelas histórias.
2. Confirme que o modal aparece sobre o conteúdo atual e que a URL continua como `/<usuario>/compartilhar`.
3. Feche o modal pelo botão, pela tecla Escape ou pelo clique fora.
4. Abra `http://localhost:3000/lina.codes/compartilhar` diretamente ou atualize essa página.
5. Confirme que o compartilhamento aparece como página completa com link de retorno à capa.

## Testar a separação da Etapa 08

- `/`: página inicial continua renderizada pelo servidor e o formulário é o único limite cliente responsável pela validação vazia e pela navegação.
- `/lina.codes/1`: o player permanece interativo no cliente com timer de 8 segundos e setas do teclado.
- Dentro de cada Story, use os três botões locais: fogo, palmas e uau. Cada opção ativa/desativa a reação; trocar de opção atualiza apenas o contador ativo sem salvar ou recarregar dados.
- Recarregar ou trocar de tela reinicia as reações locais.
- `/ranking`: as duas listas continuam sendo obtidas por Server Components assíncronos.
- O compartilhamento continua funcionando por `ShareDialog` e `Modal`, ambos em limites clientes auxiliares.
- `app/error.tsx` continua sendo o Error Boundary necessário no cliente; a interface não expõe dados técnicos.

## Recursos do plano

| Recurso | Nome no plano | Arquivos |
| --- | --- | --- |
| 1 | Sistema de Roteamento | Rotas estáticas: `app/(main)/page.tsx`, `app/(main)/ranking/page.tsx`. Rotas dinâmicas: `app/(wrapped)/[usuario]/page.tsx`, `app/(wrapped)/[usuario]/[tela]/page.tsx`, `app/(wrapped)/[usuario]/compartilhar/page.tsx`. Route Groups: pastas `(main)` e `(wrapped)`. Intercepting Route: `app/(wrapped)/[usuario]/@modal/(.)compartilhar/page.tsx`. Parallel Route e slot: `app/(wrapped)/[usuario]/@modal/default.tsx`, `app/(wrapped)/[usuario]/layout.tsx`. Dados e navegação: `lib/mock-data.ts`, `lib/routes.ts`, `components/home/github-user-form.tsx`, `components/home/popular-wrapped-card.tsx`, `components/ui/modal.tsx`, `components/wrapped/share-dialog.tsx`. |
| 2 | Sistema de Layouts | Layout raiz e metadata: `app/layout.tsx`. Shell compartilhado e modal: `app/(wrapped)/[usuario]/layout.tsx`, com `components/wrapped/story-route-shell.tsx` selecionando as rotas de Stories via `useSelectedLayoutSegment`. Conteúdo e layout da tela: `app/(wrapped)/[usuario]/[tela]/layout.tsx` e `app/(wrapped)/[usuario]/[tela]/page.tsx`. Progresso persistente com `useParams` e `Suspense`: `components/wrapped/story-progress.tsx`. Preview estático: `components/wrapped/story-player.tsx` e `app/(main)/page.tsx`. Estilos: `app/globals.css`. O shell fica no ancestral comum para persistir mesmo quando muda o valor dinâmico de `[tela]`. |
| 3 | Sistema de Navegação | Navegação declarativa com `Link` nos controles laterais e no retorno à capa; `useRouter` no avanço automático de 8 segundos e nas setas do teclado. O `StoryPlayer` cancela o timer em navegações manuais, ignora atalhos modificados e campos editáveis, e mantém a URL como fonte da tela atual. A barra permanece no layout persistente e sincronizada por `useParams`. Arquivos: `components/wrapped/story-player.tsx`, `components/wrapped/story-route-shell.tsx`, `components/wrapped/story-progress.tsx`, `app/(wrapped)/[usuario]/[tela]/page.tsx`, `lib/routes.ts` e `app/globals.css`. |
| 4 | Loading e Streaming | `app/(wrapped)/[usuario]/[tela]/loading.tsx` e `components/wrapped/story-loading.tsx` exibem o skeleton acessível das Stories; `app/(wrapped)/[usuario]/[tela]/page.tsx` mantém `StoryContent` em seu próprio `Suspense`. `/ranking` separa “Wrappeds mais visualizados” e “Wrappeds mais reagidos” em limites irmãos, com Server Components, contagens mockadas independentes e fallbacks próprios. `app/globals.css` adapta os skeletons a mobile/desktop e reduz a animação com `prefers-reduced-motion`; layout persistente e progresso continuam no shell de `[usuario]`. |
| 5 | Tratamento de Erros | Conteúdo inexistente usa `notFound()` e `app/not-found.tsx`; falhas inesperadas usam `app/error.tsx`, um `reset()` acessível e uma classificação simulada em `lib/github-error-classifier.ts`. |
| 6 | Server Components | Páginas e layouts permanecem como Server Components para resolver parâmetros, validar usuários e telas, ler dados mockados e calcular destinos. `components/home/github-user-form.tsx` é o limite cliente do formulário; `components/wrapped/story-player.tsx` mantém timer e teclado; `components/wrapped/story-reactions.tsx` implementa fogo, palmas e uau somente em estado local. `StoryProgress`, `StoryRouteShell`, `ShareDialog`, `Modal` e `app/error.tsx` permanecem em limites auxiliares justificados por hooks ou APIs do navegador. Os dados públicos passam por props serializáveis e não há busca real do GitHub, persistência ou segredo exposto. |
| 7 | Integração e Busca de Dados | A preencher na Etapa 09. |
| 8 | Sistema de Cache | A preencher na Etapa 10. |
| 9 | Server Actions | A preencher na Etapa 11. |
| 10 | API Routes | A preencher na Etapa 12. |
