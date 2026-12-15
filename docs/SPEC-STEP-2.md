# SPEC-STEP-2.md - Etapa 02: Estrutura visual e organização das páginas

## 1. Objetivo

Definir o detalhamento da Etapa 02 do projeto **GitHub Wrapped**: criar uma primeira interface visual coerente, responsiva e organizada, usando dados fictícios e preparando os componentes necessários para as etapas futuras.

Ao final desta etapa, a aplicação deve apresentar uma página inicial navegável visualmente, com identidade própria do GitHub Wrapped, formulário de usuário, botão de geração, seção de conteúdos populares e estrutura visual inicial da capa e do player de Stories.

Esta etapa não implementa busca real da API do GitHub, banco de dados, persistência, autenticação, roteamento dinâmico ou geração completa da retrospectiva.

## 2. Relação com o plano

Esta especificação deriva diretamente de [PLANO.md](./PLANO.md), especialmente da seção **ETAPA 02 - Estrutura visual e organização das páginas**.

Os recursos desta etapa são:

- identidade visual;
- página inicial;
- capa da retrospectiva;
- componentes reutilizáveis;
- organização de componentes e estilos;
- estrutura visual das telas de retrospectiva.

## 3. Estado atual esperado

Ao iniciar a implementação, o projeto já deve conter:

- Next.js 16.5.1;
- React 19;
- App Router;
- TypeScript;
- Tailwind CSS 4;
- Cache Components habilitado em `next.config.ts`;
- servidor local funcionando;
- uma página inicial e estilos globais gerados pelo scaffold, ainda não personalizados.

Os arquivos principais conhecidos são:

- `app/page.tsx`;
- `app/layout.tsx`;
- `app/globals.css`;
- `next.config.ts`;
- `package.json`.

## 4. Escopo funcional

### 4.1 Página inicial

A página inicial deve apresentar:

1. cabeçalho compacto da aplicação;
2. título principal explicando o GitHub Wrapped;
3. campo para informar o usuário do GitHub;
4. botão com o texto **Gerar Wrapped**;
5. seção chamada **Wrappeds populares**;
6. cards de retrospectivas fictícias;
7. uma demonstração visual da capa da retrospectiva;
8. uma demonstração visual inicial do player de Stories.

O objetivo visual é permitir que a página seja compreendida sem dados externos. Nenhum resultado precisa depender de uma chamada à API nesta etapa.

### 4.2 Campo de usuário

O campo deve:

- possuir o rótulo **Usuário do GitHub**;
- utilizar o tipo `text`;
- possuir placeholder como `octocat`;
- ser associado ao campo por `label`;
- validar visualmente o estado vazio apenas quando houver interação real;
- usar nomes sem limitação desnecessária nesta etapa.

Como não haverá integração nesta etapa, o botão pode:

- prevenir o envio padrão do formulário;
- atualizar um estado visual local, se necessário;
- não redirecionar para outra rota;
- não consultar dados externos.

O comportamento exato pode permanecer visual, mas o componente deve ser preparado para receber uma função futura no lugar de uma alteração local.

### 4.3 Capa da retrospectiva

A capa deve ser apresentada como um cartão em formato vertical, com:

- avatar fictício;
- nome de usuário;
- nome de exibição opcional;
- ano, por exemplo `2026`;
- título como **GitHub Wrapped**;
- resumo visual curto;
- elementos decorativos consistentes com a identidade visual.

A implementação inicial pode usar iniciais ou uma imagem local fictícia em vez de acessar o domínio do usuário.

### 4.4 Player de Stories

**Apresentação visual:**

O player deve simular a experiência de visualização de Stories em formato vertical, utilizando uma proporção próxima de 9:16.

O conteúdo deve ocupar uma área visual bem definida, com:

- Fundo próprio para cada slide.
- Tipografia de destaque.
- Elementos gráficos decorativos.
- Indicadores de progresso na parte superior.
- Identificação do usuário.
- Controles discretos de navegação.

O slide demonstrativo não deve parecer um card convencional colocado dentro de um contêiner. Ele deve representar uma tela de retrospectiva completa, com composição visual independente.

Nesta etapa, basta implementar um slide demonstrativo e os controles visuais previstos no escopo. Não implementar funcionalidades avançadas de navegação.

**Estrutura visual mínima:**

- área central com proporção aproximada de 9:16;
- barra superior com progresso representado por segmentos;
- identificação do usuário no topo;
- pelo menos um slide demonstrativo;
- fundo próprio para o slide;
- tipografia de destaque e elementos gráficos decorativos;
- botão ou área visual discreta para avançar;
- botão ou área visual discreta para voltar;
- indicador visual de progresso.

Esta etapa não exige reprodução automática, timers reais, navegação entre rotas ou controle avançado de teclado.

Os controles podem ser inertes, limitados a um estado visual local ou preparados para controle futuro, desde que não implementem funcionalidades avançadas de etapas posteriores.

### 4.5 Wrappeds populares

A seção deve apresentar pelo menos três cards fictícios. Cada card pode conter:

- avatar;
- nome de usuário;
- ano;
- quantidade fictícia de repositórios;
- quantidade fictícia de commits ou contribuições;
- tema visual ou gradiente diferente.

Os dados devem ser centralizados em um arquivo de dados de mock, não espalhados diretamente nos componentes.

## 5. Identidade visual

### 5.1 Direção visual

A interface deve seguir uma linguagem inspirada em retrospectivas digitais e no ecossistema GitHub, mantendo:

- fundo escuro;
- superfícies elevadas;
- bordas sutis;
- contraste alto;
- gradientes e cores vibrantes usados com moderação;
- tipografia legível;
- cantos arredondados;
- composição responsiva.

O tema visual pode usar referências a GitHub, mas não precisa copiar a interface oficial. É necessário apenas estabelecer uma identidade clara e consistente.

### 5.2 Cores sugeridas

As cores exatas podem ser refinadas na implementação, mas devem existir como tokens no CSS ou classes reutilizáveis:

- fundo principal: quase preto;
- superfície: cinza escuro;
- texto principal: branco;
- texto secundário: cinza claro;
- destaque verde: relacionado à atividade no GitHub;
- destaque roxo ou azul: usado em cards e gradientes;
- cor de erro: vermelha, caso o estado vazio seja exibido.

O contraste entre texto e fundo deve ser verificável visualmente em telas claras e escuras.

### 5.3 Tipografia

O projeto já inclui fontes otimizadas pela `next/font`. A implementação pode continuar usando a fonte configurada no layout.

Recomenda-se:

- títulos grandes com peso alto;
- textos curtos e diretos;
- evitar excesso de texto em cards e slides;
- preservar hierarquia visual em todos os tamanhos.

### 5.4 Direção de experiência — GitHub Wrapped

A experiência visual deve ser inspirada no Spotify Wrapped, especialmente na maneira como os dados são transformados em uma narrativa visual envolvente.

O GitHub Wrapped não deve parecer um dashboard administrativo ou uma página convencional de estatísticas. A proposta é criar uma experiência de retrospectiva digital, com telas individuais, identidade visual marcante e apresentação criativa dos dados.

**Características da experiência:**

- Telas verticais, inspiradas no formato Stories.
- Números grandes e elementos gráficos expressivos.
- Textos curtos, com linguagem descontraída.
- Gradientes, cores vibrantes e fundos com personalidade.
- Animações sutis e transições visuais.
- Indicadores de progresso semelhantes aos Stories.
- Composição visual diferente entre as telas, mantendo a identidade do produto.
- Layout responsivo para dispositivos móveis e desktops.

**Demonstração na página inicial:**

A página inicial deve apresentar uma demonstração visual da experiência que o usuário encontrará ao gerar seu Wrapped.

Essa demonstração deve incluir:

- Uma capa visualmente impactante.
- Uma prévia do player de Stories.
- Pelo menos um slide demonstrativo com estatísticas fictícias.
- Elementos visuais que comuniquem claramente a ideia de retrospectiva.

**Direção criativa:**

A interface pode explorar elementos gráficos relacionados à programação, como:

- Blocos inspirados no gráfico de contribuições do GitHub.
- Representações visuais de linguagens de programação.
- Gráficos estilizados de atividade.
- Formas geométricas, brilhos e gradientes.
- Elementos que remetam ao universo de desenvolvimento de software.

Cada tela deve ter uma composição própria. Evitar simplesmente repetir cards com números diferentes.

A referência ao Spotify Wrapped deve orientar a experiência, não resultar em uma cópia da interface original.

### 5.5 Hierarquia visual e composição

A hierarquia visual deve priorizar:

1. Informação principal da tela.
2. Número ou estatística em destaque.
3. Texto explicativo curto.
4. Elementos gráficos complementares.

Evitar excesso de informações simultâneas. Cada tela deve comunicar uma ideia principal de maneira rápida e intuitiva.

A interface deve transmitir a sensação de um produto digital moderno, criativo e bem acabado, e não de um protótipo genérico.

## 6. Estrutura esperada

### 6.1 Organização de componentes

Criar componentes na pasta `components/`, preferencialmente separados por responsabilidade.

Estrutura sugerida:

```text
app/
  page.tsx
  layout.tsx
  globals.css

components/
  home/
    github-user-form.tsx
    popular-wrapped-card.tsx
    popular-wrappeds.tsx
  wrapped/
    wrapped-cover.tsx
    story-player.tsx
  ui/
    button.tsx
    input.tsx

lib/
  mock-data.ts
```

A estrutura é uma orientação, não uma exigência rígida. Componentes pequenos e claros são preferíveis a abstrações excessivas.

### 6.2 Separação por responsabilidade

- `app/page.tsx`: composição da página inicial;
- `components/home/`: componentes específicos da tela inicial;
- `components/wrapped/`: componentes relacionados à retrospectiva;
- `components/ui/`: elementos básicos reutilizáveis;
- `lib/mock-data.ts`: dados fictícios compartilhados;
- `app/globals.css`: tokens globais, estilos base e utilitários realmente globais.

Evitar estilos repetidos em componentes quando já houver um padrão reutilizável.

## 7. Tipos e dados fictícios

Os dados de mock devem possuir tipos explícitos. Exemplo conceitual:

```ts
type PopularWrapped = {
  username: string;
  displayName: string;
  year: number;
  repositories: number;
  contributions: number;
  accent: "green" | "purple" | "blue";
};
```

Os dados devem ser usados apenas para apresentação visual. Não criar ainda chamadas HTTP, servidor de dados, cache ou persistência.

## 8. Requisitos técnicos

### 8.1 Next.js e React

- manter App Router;
- manter a página em `app/page.tsx`;
- utilizar componentes do React de forma coerente;
- adicionar `useState` apenas se for necessário para interação local visual;
- não criar rotas dinâmicas nesta etapa;
- não usar APIs futuras antes do momento definido no plano.

### 8.2 TypeScript

- não utilizar `any`;
- definir tipos para dados mockados e propriedades dos componentes;
- corrigir todos os erros e avisos relevantes;
- manter o modo estrito do projeto.

### 8.3 Estilização

- utilizar Tailwind CSS ou classes globais quando forem mais adequadas;
- manter consistência visual entre componentes;
- evitar CSS duplicado sem necessidade;
- preservar responsividade;
- não adicionar biblioteca de componentes ou de animação sem autorização.

### 8.4 Imagens

Os avatares de mock podem ser:

- iniciais estilizadas;
- SVG local criado para o projeto;
- uma imagem pública já disponível no projeto.

O uso de `next/image` deve considerar o domínio da imagem. Não criar domínio remoto novo sem necessidade.

## 9. Responsividade

### 9.1 Mobile

- uma coluna principal;
- formulário ocupando toda a largura;
- cards em lista ou carrossel simples;
- player de Stories centralizado e com largura limitada;
- espaçamento e fontes reduzidos quando necessário;
- evitar overflow horizontal.

### 9.2 Tablet

- duas colunas apenas quando houver espaço suficiente;
- cards populares distribuídos em grade;
- manter a hierarquia visual clara.

### 9.3 Desktop

- composição centralizada com largura máxima;
- seção principal organizada em duas áreas quando apropriado;
- capa e preview visíveis sem forçar o usuário a scroll excessivo;
- largura máxima para evitar linhas de texto muito longas.

## 10. Acessibilidade mínima

- usar elementos semânticos como `header`, `main`, `section` e `form`;
- associar `label` ao campo de usuário;
- utilizar `alt` em imagens ou `aria-label` em controles visuais representados por ícones;
- manter foco visível em controles;
- preservar contraste adequado;
- evitar conteúdo funcional acessível apenas por cor;
- usar `aria-live` somente se houver feedback de interação real.

## 11. Estados visuais

Nesta etapa, os estados necessários são principalmente estáticos ou locais:

- formulário vazio;
- campo com texto;
- botão em estado normal;
- botão em estado visual de foco ou hover;
- card popular normal;
- card popular em hover;
- player no primeiro slide;
- preview da capa.

Não implementar estados permanentes ligados a carregamento, erro de rede ou sucesso da API.

## 12. Fora do escopo

Esta etapa não deve incluir:

- busca de usuário no GitHub;
- autenticação;
- rotas como `/wrapped/[username]`;
- layouts específicos de página;
- navegação global;
- streaming ou `loading.tsx`;
- `error.tsx`;
- Server Components obtendo dados;
- cache;
- Server Actions;
- API Routes;
- Supabase;
- persistência de retrospectivas;
- geração das métricas reais;
- compartilhamento;
- download de imagem;
- testes automatizados complexos.

Esses itens serão abordados nas etapas posteriores do plano.

## 13. Implementação planejada

### Passo 1: Ajustar metadados e base visual

- alterar o título e a descrição da aplicação;
- definir idioma da página como `pt-BR`;
- substituir estilos padrão do scaffold;
- configurar tokens visuais no `globals.css`;
- remover referências ao template inicial.

### Passo 2: Criar dados fictícios

- criar o arquivo de dados mock;
- definir tipagens;
- preparar pelo menos três usuários populares.

### Passo 3: Criar componentes básicos

- criar componentes de botão e campo se forem realmente necessários;
- criar formulário da página inicial;
- criar card de Wrapped popular;
- criar capa da retrospectiva;
- criar player visual inicial.

### Passo 4: Compor a página inicial

- substituir o conteúdo padrão de `app/page.tsx`;
- organizar título, formulário, preview e cards;
- manter a página simples e legível.

### Passo 5: Validar responsividade e qualidade

- executar o servidor de desenvolvimento;
- conferir desktop e mobile;
- executar lint;
- executar build;
- corrigir erros encontrados.

## 14. Critérios de aceite

A Etapa 02 estará concluída somente quando todos os itens forem verdadeiros:

- [ ] a página inicial não contém o conteúdo padrão do create-next-app;
- [ ] o título e a descrição da aplicação estão atualizados;
- [ ] existe um campo identificado como usuário do GitHub;
- [ ] existe um botão **Gerar Wrapped**;
- [ ] existe uma seção com Wrappeds populares;
- [ ] pelo menos três cards populares são renderizados com dados fictícios;
- [ ] existe uma prévia visual da capa da retrospectiva;
- [ ] existe uma estrutura inicial do player de Stories;
- [ ] os componentes estão organizados em arquivos coerentes;
- [ ] os dados mockados estão tipados;
- [ ] não foram implementadas funcionalidades de etapas futuras;
- [ ] não há erros de TypeScript;
- [ ] o lint passa sem novos erros;
- [ ] o build passa;
- [ ] o servidor local responde sem erros;
- [ ] a interface não apresenta overflow horizontal;
- [ ] a experiência foi conferida em ao menos um viewport móvel e um desktop.

## 15. Validação

Após a implementação, executar os seguintes comandos na raiz do projeto:

```bash
npm run dev
npm run lint
npm run build
```

Validações manuais:

1. abrir `http://localhost:3000`;
2. confirmar o carregamento da identidade visual;
3. testar o campo e o botão;
4. conferir os cards populares;
5. conferir a capa;
6. conferir o player visual;
7. redimensionar a página para uma largura móvel;
8. verificar largura de desktop;
9. conferir console do navegador e terminal;
10. corrigir qualquer erro antes de concluir.

## 16. Fluxo de trabalho da etapa

Antes da implementação, o agente deverá:

1. explicar os conceitos usados nesta etapa;
2. indicar quais arquivos serão alterados;
3. implementar somente o escopo desta especificação;
4. explicar as decisões técnicas;
5. executar validações;
6. registrar o que foi aprendido;
7. orientar a criação do commit da etapa.

Não iniciar a Etapa 03 sem confirmação explícita.

## 17. Registro esperado de aprendizagem

Ao concluir, atualizar a tabela de aprendizagem de [PLANO.md](./PLANO.md) com uma descrição curta que informe:

- o que foi desenvolvido;
- quais conceitos ou recursos do Next.js foram utilizados;
- como os componentes e estilos foram organizados;
- principais dificuldades;
- o que foi compreendido.

Exemplo de preenchimento após a conclusão:

> Estrutura visual da aplicação criada, com página inicial, formulário, cards populares, capa e preview de Stories utilizando dados fictícios. Componentes organizados por responsabilidade e Tailwind CSS aplicado de forma responsiva. Interface validada em mobile e desktop; build e lint aprovados.
