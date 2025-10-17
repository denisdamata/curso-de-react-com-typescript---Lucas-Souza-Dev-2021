#  YOUTUBE - ⭐️ Curso de React com Typescript - Lucas Souza Dev (2021)

Este curso não aborda a parte de CSS, por isto o visual da aplicação é bem precário.

Playlist: [⭐️ Curso de React com Typescript](https://www.youtube.com/playlist?list=PL29TaWXah3iZktD5o1IHbc7JDqG_80iOm)

Playlist recente: [Curso base de React Native 2025](https://www.youtube.com/playlist?list=PL29TaWXah3ibI0ewWkI7xMI952wHEaFTK)

Várias playlist do "Lucas Souza Dev": [https://www.youtube.com/@LucasSouzaDev/playlists](https://www.youtube.com/@LucasSouzaDev/playlists)

Sugestão de IDE: VS Code com um monte de plugin instalado [Aula01](https://www.youtube.com/watch?v=1bEbBkWc4-I&list=PL29TaWXah3iZktD5o1IHbc7JDqG_80iOm&index=1&t=192s). 

Documentação oficial do React: [https://pt-br.react.dev/reference/react](https://pt-br.react.dev/reference/react) 

Criando um projeto modelo de React com Typescript:
```bash
npx create-react-app my-react-app --template typescript
```

Aqui está uma versão corrigida e completa da descrição de cada pasta e arquivo no seu projeto React com TypeScript:

```
src
├── app                         # Pasta principal para a configuração e estrutura do aplicativo.
│   ├── App.tsx                 # Componente raiz do aplicativo, responsável por renderizar as rotas e a estrutura geral.
│   ├── pages                   # Contém as páginas do site, cada uma representando uma visualização distinta.
│   │   ├── dashboard           # A página inicial ou painel de controle.
│   │   │   └── Dashboard.tsx   # Componente específico da página de dashboard.
│   │   ├── index.ts            # Arquivo para exportar as páginas; serve para evitar avisos em outras partes do código.
│   │   └── login               # Contém a página de login.
│   ├── routes                  # Gerencia a navegação entre as diferentes páginas do aplicativo.
│   └── shared                  # Conteúdo compartilhado entre diferentes partes do projeto.
│       ├── components          # Contém componentes reutilizáveis, como botões, inputs e layouts, que podem ser usados em várias páginas.
│       ├── contexts            # Contextos do React para gerenciamento de estado global ou compartilhado.
│       ├── hooks               # Hooks personalizados para encapsular lógica reutilizável e efeitos colaterais.
│       └── services            # Funções relacionadas ao acesso a APIs e manipulação de dados, incluindo lógica básica de acesso a informações.
└── index.tsx                   # Ponto de entrada do aplicativo, onde o React é inicializado e a árvore de componentes é montada.
```

Além do Browser Router e Navigate (antigo Switch), é mostrado duas formas simples de navegar entre páginas com Link e `useHistory`.

`routes` estabelece a conexão entre as páginas do site. O arquivo `index` de `routes` foi renomeado para `.jsx`, pois tem código não-trivial dentro dele.

SPA é "Single Page Application". O React foi feito para sites de apenas uma página, tudo ocorre dentro de `index.html` da pasta `public` em `body` -> `div id="root"` (tag `root`). Todas as páginas são renderizadas dentro deste arquivo pelo JavaScript, ele destrói uma página e cria outra no lugar, é assim que um SPA funciona. Devido ao React ser SPA, ele não tem as rotas nativamente, então é necessário instalar o React Router DOM para ter as rotas nele:

```bash
yarn add react-router-dom
yarn add -D @types/react-router-dom # React Router DOM pro TypeScript. `-D` especifica que é dependência apenas para desenvolvimento
```

Antes de aprender sobre hooks de otimização, como `useMemo` e `useCallback`, tenha em mente que eles geram uma sobrecarga (*overhead*), além tornar o código mais complexo, então, sim, eles são especiais para otimização, mas só use eles se, realmente, o processamento for alto e houver necessidade. 

[DeepSeek] O `useEffect` e `useMemo` são muito úteis para isolar processamentos longe de estados do React. Quando um estado é atualizado, o componente inteiro é re-renderizado. Apesar de serem similares — ambos executam funções baseadas em uma lista de dependências — existem diferenças entre eles. A diferença central está no momento de execução e no propósito dentro do ciclo de vida do componente. O **`useMemo`** opera **durante o processo de renderização**, executando cálculos de forma síncrona. Seu objetivo é otimizar a performance por meio da memoização de valores computados, retornando diretamente o resultado do cálculo para ser utilizado no JSX da renderização atual. Entretanto, cálculos muito pesados podem travar a interface do usuário até a sua conclusão. Por outro lado, o **`useEffect`** é projetado para **efeitos colaterais que ocorrem após a renderização completa** do componente. Ele executa de forma assíncrona, permitindo que a exibição inicial não seja bloqueada. Diferentemente do `useMemo`, `useEffect` não retorna valores para o JSX; é utilizado para operações como chamadas de API, manipulações diretas do DOM, subscribes e qualquer ação que precise sincronizar o componente com sistemas externos. Em suma: utilize `useMemo` quando precisar de valores calculados para a renderização atual; use `useEffect` quando precisar executar ações como consequências de uma renderização já concluída.

**Youtube:** [Diferença UseEffect VS UseMemo](https://www.youtube.com/watch?v=j9C8IMeTznc&t=4s)

As funções em React são como variáveis, elas possuem um endereço na memória, e toda vez que um STATE é modificado, todo o componente é re-renderizado, incluíndo as funções, porque elas ganham uma nova referência e o React vê a necessidade de re-processar a função. 

**Youtube:** [React memo vs useMemo vs useCallback (Muito fácil) - React hooks #5](https://www.youtube.com/watch?v=c6QO8ePE_a8&source_ve_path=MjM4NTE)

`useRef` só pega a referência de um componente para usar em outro lugar, ele é mais econômico, simples e não exige re-renderização como o `useState`. Por exemplo, no vídeo o autor usa um `useState` para pega continuamente o que o usuário digita no componente INPUT, mas, digamos, que você não precisa monitorar o que o usuário digita, você só precisa do valor do INPUT quando o usuário aperta o botão de logar. Neste caso, você pode simplesmente usar uma `useRef` pra pegar a referência do botão, usando a propriedade `ref` do botão, e pegar o valor do INPUT somente quando o botão de logar for pressionado. No vídeo, o autor resolve o problema de mudar o foco para o próxmio INPUT quando o botão ENTER é pressionado no INPUT atual. 

O React hook customizado é só uma função que contém um React Hook. 

O INTERFACE é só por causa da tipagem do Typescript, ou seja, se fosse no Javascript não seria necessário usar INTERFACE para abstração de componentes, como ocorre na abstração da componente de INPUT, da tela de login, da aula 12. No Javascript, também, é necessário usar PROPS para compartilhar propriedade entre diferentes componentes - que podem estar no mesmo arquivo ou em arquivos separados - mas não é necessário especificar o tipo do parâmetro. O Typescript só exige tipagem, mas isto demanda o uso de INTERFACE e deixa o código mais complicado, por isso ver a abstração em Javascript primeiro é mais fácil e didático. 
 
O CONTEXT é para compartilhar a mesma informação com várias componentes, e é a forma recomendada de fazer compartilhamento. `createContext` cria o contexto e `useContext` consome ele. Para fazer uma componente filha de um contexto é só envelopar ele com o contexto criado, e no vídeo o autor envelopa todas as rotas em `src/App.tsx`. O `useContext` é colocado dentro da pasta de `shared/hooks`, apenas, pra poupar a dupla importação de `useContext` e o contexto criado, é somente isto. Aulas 15, 16 e 17.

A atividade de criar lista das aulas 20 e 21 é trabalhosa, mas não tem muito conceito novo de React. Para testar se um elemento pertence a uma lista de strings a gente pode usar `includes`, mas para objeto a gente tem que usar o `some`. Além dessas funções de varredura também é usado o `map` e o `filter`. Tal como nos INPUTS anteriores, o que aparece, visualmente, no navegador não corresponde ao valor real do STATE, então o STATE tem que ser recriado e alterado para que, o quê o usuário vê na tela corresponda ao valor real armazenado. 

O termo "*service*" é profundamente ambíguo no desenvolvimento de software porque sua semântica varia radicalmente conforme o padrão arquitetural e o nível de abstração em que é aplicado. Em arquiteturas em camadas tradicionais, *services* representam a lógica de negócio pura (Service Layer); no frontend moderno, são geralmente camadas de infraestrutura para consumo de APIs externas; em microsserviços, referem-se a aplicações independentes e deployáveis; enquanto em padrões como Service Locator, denotam componentes centrais do framework ou plataforma que são acessados globalmente. Essa polissemia existe porque "serviço" é um conceito genérico que pode descrever qualquer unidade que "serve" uma funcionalidade, desde regras de domínio até integrações técnicas ou sistemas completos.
 
```bash
yarn add -D json-server
yarn add axios
```

Os elementos do `db.json` precisam ter um índice para que o json-server funcione corretamente. O servidor e o cliente são independentes e rodam separados. No cliente, os dois arquivos de configuração e tratamento de erro do API são bem simples. O CRUD em `TarefasService.ts` ficou um pouco complexo por causa da abstração, mas com ele pronto é só usar com `useEffect`, que é o hook mais apropriado para isso. O `useEffect` não aceita uma função assíncrona de imediato, você pode colocar uma função assíncrona dentro dele, mas a chamada API retorna um Promise e podemos usar o `.then` para lidar com ele. Pra pegar os dados do servidor basta acrescentar um `useEffect` no Dashboard usando `getAll`, mas não se esqueça de usar `useEffect` com uma lista de dependências vazia para ele ser executado só no começo. Pra acrescentar uma tarefa com o POST é bem semelhante ao `getAll`, só que isto é feito dentro da função que acrescenta uma nova tarefa a lista, fazendo primeiro a requisição ao servidor e depois atualizando o estado dentro do `TarefasService.create()`. Deletar tarefa é semelhante e mais simples que atualizar, só que o ID deve ser único para não gerar conflito, e pra isto foi criada uma breve função pra pegar o ID máximo do STATE.
