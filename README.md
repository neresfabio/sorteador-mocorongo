# Sorteador Mocorongo

Um sorteador numérico temático feito com HTML, CSS e JavaScript puro.

Além de funcionar como recurso para eventos, aulas e apresentações, este
repositório foi organizado como material de estudo. Você pode executar a
aplicação pronta, acompanhar sua construção por etapas e modificar o projeto
para praticar desenvolvimento web.

## O que você vai aprender

Ao estudar este projeto, você terá contato com:

- HTML semântico e formulários;
- seletores e eventos do DOM;
- leitura e validação de campos;
- troca de telas com classes CSS;
- temas visuais com `data-*` e variáveis CSS;
- arrays, números aleatórios e `splice()`;
- funções assíncronas com `Promise`, `async` e `await`;
- estados de interface e recursos básicos de acessibilidade;
- publicação de um site estático com GitHub Pages.

## Experimente

1. informe um título e um subtítulo;
2. escolha um dos cinco temas;
3. defina o intervalo e a quantidade de resultados;
4. avance para a apresentação;
5. revele cada número no seu próprio ritmo;
6. acompanhe o histórico sem repetições.

O projeto aceita números de `1` a `250` e até `50` resultados por sessão.

## Como executar

O projeto não usa framework, servidor ou dependências de runtime.

### Opção rápida

Abra o arquivo `index.html` no navegador.

### Opção recomendada para estudar

Na raiz do projeto, inicie um servidor local:

```bash
python3 -m http.server 8000
```

Depois acesse:

```text
http://localhost:8000
```

O servidor local reproduz melhor o comportamento de uma hospedagem real e
evita limitações do protocolo `file://`.

## Trilha de aprendizagem

O tutorial completo está em [`roteiro-aula.md`](roteiro-aula.md).

Ele está dividido em etapas que acompanham o código atual:

1. conhecer o problema e a estrutura do projeto;
2. entender as duas telas do HTML;
3. construir o layout e os temas com CSS;
4. capturar elementos e eventos com JavaScript;
5. validar o formulário e transferir os dados;
6. sortear números sem repetição;
7. animar, registrar e encerrar a sessão;
8. revisar acessibilidade e publicar o projeto.

Em cada etapa há:

- objetivo de aprendizagem;
- arquivos para observar;
- explicação do código;
- teste manual;
- desafio para praticar.

## Como o sorteio evita repetições

O JavaScript cria um array com todos os números disponíveis. A cada rodada:

1. escolhe um índice aleatório;
2. remove o item com `splice()`;
3. mostra o número removido;
4. guarda o resultado no histórico.

Como o número deixa o array, ele não pode ser escolhido novamente na mesma
sessão. Veja a implementação em
[`src/scripts/script.js`](src/scripts/script.js).

> O projeto usa `Math.random()`. Ele é adequado para atividades recreativas,
> educativas e promocionais, mas não para sorteios que exijam auditoria
> criptográfica ou jurídica.

## Estrutura do projeto

```text
sorteador-mocorongo/
├── assets/
│   ├── fonts/              # fontes locais
│   ├── optimized/          # cenários WebP usados pela aplicação
│   └── *.png               # imagens originais para edição
├── src/
│   ├── scripts/
│   │   └── script.js       # validação, telas e lógica do sorteio
│   └── styles/
│       └── app.css         # layout, temas e animações
├── CONTRIBUTING.md         # orientação para contribuições
├── index.html              # entrada da aplicação
├── roteiro-aula.md         # tutorial passo a passo
└── temas.md                # histórico e direção visual dos temas
```

## Conceitos importantes no código

| Conceito | Onde observar |
| --- | --- |
| HTML semântico e atributos ARIA | `index.html` |
| Layout responsivo e `clamp()` | `src/styles/app.css` |
| Seletores e eventos do DOM | início e final de `src/scripts/script.js` |
| Validação dos campos | `configurarSessaoSorteio()` |
| Pool de números | `sessaoSorteio.numerosDisponiveis` |
| Sorteio sem repetição | `sortearProximoNumero()` |
| Animação assíncrona | `animarNumeroSorteado()` |
| Histórico da sessão | `adicionarNumeroAoHistorico()` |

## Publicar no GitHub Pages

Este projeto já usa caminhos relativos e pode ser publicado como site estático.

### 1. Criar e enviar o repositório

Execute os comandos dentro da pasta `sorteador-mocorongo`:

```bash
git init
git add .
git commit -m "Publica primeira versao do Sorteador Mocorongo"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/sorteador-mocorongo.git
git push -u origin main
```

Antes disso, crie no GitHub um repositório vazio chamado
`sorteador-mocorongo`. Troque `SEU-USUARIO` pelo seu nome de usuário.

### 2. Ativar o Pages

No repositório do GitHub:

1. abra **Settings**;
2. acesse **Pages**;
3. em **Build and deployment**, escolha **Deploy from a branch**;
4. selecione a branch `main` e a pasta `/ (root)`;
5. clique em **Save**.

Depois da publicação, o endereço normalmente será:

```text
https://SEU-USUARIO.github.io/sorteador-mocorongo/
```

### 3. Conferir a publicação

- abra a aplicação no endereço público;
- teste todos os temas;
- faça um sorteio completo;
- confira as imagens e fontes;
- teste com teclado e em uma janela menor;
- adicione o link publicado na seção **About** do repositório.

## Ideias para continuar praticando

- permitir excluir um resultado do histórico;
- salvar a última configuração em `localStorage`;
- criar um botão para reiniciar mantendo o tema;
- adicionar um novo tema seguindo o contrato de `data-theme`;
- criar testes automatizados para as regras numéricas;
- compartilhar o resultado final como texto.

## Contribuições

Correções didáticas, melhorias de acessibilidade e novos desafios são
bem-vindos. Leia [`CONTRIBUTING.md`](CONTRIBUTING.md) antes de enviar uma
alteração.

## Créditos

Projeto educacional da **Mocorongo Tech**, criado para aprender construindo uma
ferramenta útil e com identidade amazônica.
