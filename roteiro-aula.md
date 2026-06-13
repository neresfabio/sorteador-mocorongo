# Roteiro de Aula: Sorteador Mocorongo

Este roteiro ensina desenvolvimento web a partir de uma aplicação real. A
proposta não é apenas copiar código: em cada etapa, observe uma parte do
projeto, entenda sua responsabilidade, faça um teste e experimente uma mudança.

## Resultado esperado

Ao final, você deverá conseguir explicar:

- como o HTML organiza as telas;
- como o CSS controla layout, temas e estados;
- como o JavaScript encontra e modifica elementos;
- como os dados saem do formulário e chegam à apresentação;
- como o sorteio evita números repetidos;
- como uma animação assíncrona funciona;
- por que validação e acessibilidade fazem parte da aplicação.

## Antes de começar

Você precisa de:

- um navegador moderno;
- um editor de código;
- noções básicas de arquivos e pastas;
- curiosidade para testar pequenas mudanças.

Não é necessário instalar bibliotecas. Para executar com servidor local:

```bash
python3 -m http.server 8000
```

Acesse `http://localhost:8000`.

## Mapa dos arquivos

```text
index.html                  estrutura e conteúdo
src/styles/app.css          aparência, layout, temas e animações
src/scripts/script.js       comportamento e regras do sorteio
assets/                     imagens e fontes locais
```

Uma forma útil de pensar no projeto:

- o HTML diz **o que existe**;
- o CSS diz **como aparece**;
- o JavaScript diz **como se comporta**.

---

## Etapa 1 — Entender o problema

### Objetivo

Transformar uma necessidade em regras claras antes de programar.

O Sorteador Mocorongo precisa:

1. receber título, subtítulo, tema, intervalo e quantidade;
2. impedir configurações inválidas;
3. trocar da configuração para a apresentação sem abrir outra página;
4. revelar um número por vez;
5. não repetir resultados;
6. encerrar ao atingir a quantidade escolhida.

### Observe

Abra a aplicação pronta e percorra o fluxo completo. Depois responda:

- quais dados são obrigatórios?
- o que muda quando um tema é selecionado?
- o que acontece após o último resultado?
- quais controles ficam bloqueados durante a animação?

### Aprendizado

Programar começa por identificar entradas, regras, estados e saídas.

### Desafio

Escreva uma nova regra de negócio para o projeto sem implementá-la. Exemplo:
"a quantidade padrão deve ser 5".

---

## Etapa 2 — Ler a estrutura HTML

### Objetivo

Entender como uma única página pode representar duas telas.

Abra `index.html`. Dentro de `<main class="container">`, existem duas seções:

```html
<section class="screen-config">...</section>
<section class="screen-sorteio is-hidden">...</section>
```

`screen-config` contém o formulário. `screen-sorteio` contém a apresentação.
A classe `is-hidden` deixa a segunda tela oculta no estado inicial.

### Campos e rótulos

Cada campo usa um `label` ligado ao seu `input`:

```html
<label for="titulo">Título</label>
<input type="text" id="titulo" maxlength="60" required>
```

O valor de `for` precisa ser igual ao `id`. Assim, clicar no rótulo leva o foco
ao campo e tecnologias assistivas conseguem identificar sua função.

### Botões de tema

Cada tema guarda um valor no atributo `data-theme`:

```html
<button class="bt-tema" data-theme="arraial">Arraial</button>
```

O texto é apresentado à pessoa. O valor `arraial` é lido pelo JavaScript.

### Recursos de acessibilidade

Procure no HTML:

- `aria-labelledby`;
- `aria-describedby`;
- `aria-pressed`;
- `aria-live`;
- `role="alert"` e `role="status"`.

Esses atributos dão contexto sobre estados e atualizações que não são
comunicados apenas pelo texto estático.

### Teste manual

Use a tecla `Tab` para percorrer os controles. Clique nos textos dos rótulos e
confirme se o campo correspondente recebe foco.

### Desafio

Altere os textos de `placeholder` sem remover os `label`. Compare a função
visual de um com a função semântica do outro.

---

## Etapa 3 — Compreender o CSS

### Objetivo

Identificar como o visual é dividido entre base, componentes, estados e temas.

Abra `src/styles/app.css`.

### Fontes locais

No início do arquivo, `@font-face` registra fontes armazenadas em `assets/`:

```css
@font-face {
  font-family: "Inter";
  src: url("../../assets/fonts/inter-latin.woff2") format("woff2");
  font-display: swap;
}
```

O caminho começa em `src/styles/`, por isso usa `../../` para voltar até a raiz.

### Variáveis CSS

As propriedades em `:root` centralizam decisões visuais:

```css
:root {
  --color-primary: ...;
  --space-md: ...;
  --radius-md: ...;
}
```

Quando vários componentes usam a mesma variável, uma mudança pode atualizar
todo o sistema visual.

### Layout responsivo

O projeto combina:

- Grid para organizar campos e resultados;
- Flexbox para alinhar componentes;
- media queries para adaptar largura e altura;
- `clamp()` para criar tamanhos fluidos em telas grandes.

Exemplo conceitual:

```css
font-size: clamp(40px, 5vw, 128px);
```

O primeiro valor é o mínimo, o segundo cresce com a tela e o terceiro é o
máximo.

### Estados

Classes de estado permitem que o JavaScript mude a interface:

- `.is-hidden`: oculta uma tela;
- `.is-selected`: marca o tema escolhido;
- `.is-invalid`: destaca uma pendência;
- `.is-rolling`: representa a animação em andamento;
- `.is-revealed`: destaca o resultado;
- `.is-complete`: reorganiza a tela ao final.

### Temas

O JavaScript adiciona classes como `.tema-arraial` à tela de sorteio. O CSS
associa essas classes às imagens, fontes e cores correspondentes.

As imagens usadas pela página estão em `assets/optimized/`. Os PNGs da raiz de
`assets/` são fontes de edição e não são carregados pela interface.

### Teste manual

No DevTools do navegador:

1. selecione `.screen-sorteio`;
2. adicione e remova uma classe `tema-*`;
3. observe o fundo e a tipografia;
4. ative `.is-complete` e veja a mudança de layout.

### Desafio

Altere uma variável de cor em `:root` e localize todos os componentes afetados.

---

## Etapa 4 — Capturar o DOM e ouvir eventos

### Objetivo

Conectar o JavaScript aos elementos da página.

Abra o início de `src/scripts/script.js`:

```js
const screenConfig = document.querySelector('.screen-config');
const btnIrSorteio = document.querySelector('#btn-ir-sorteio');
const botoesTema = document.querySelectorAll('.bt-tema');
```

`querySelector()` retorna o primeiro elemento compatível.
`querySelectorAll()` retorna uma coleção de elementos.

O objeto `campos` agrupa os inputs:

```js
const campos = {
  titulo: screenConfig.querySelector('#titulo'),
  subtitulo: screenConfig.querySelector('#subtitulo'),
  de: screenConfig.querySelector('#de'),
  ate: screenConfig.querySelector('#ate'),
  qtd: screenConfig.querySelector('#qtd')
};
```

Isso permite percorrer todos com `Object.entries(campos)`.

### Eventos

No final do arquivo, `addEventListener()` registra as reações da interface:

```js
campo.addEventListener('input', () => {
  atualizarEstadoBotao();
});
```

O evento `input` acontece enquanto a pessoa altera o campo. O evento `click` é
usado nos botões.

### Seleção de tema

Cada botão é percorrido com `forEach()`. No clique:

1. `botaoTema.dataset.theme` lê o atributo `data-theme`;
2. o valor é guardado em `temaSelecionado`;
3. `.is-selected` marca visualmente apenas o botão atual;
4. `aria-pressed` comunica a seleção;
5. o estado do botão de avançar é recalculado.

### Teste manual

Adicione temporariamente:

```js
console.log(botaoTema.dataset.theme);
```

Clique nos temas, confira o Console e depois remova o teste.

### Desafio

Crie um botão de tema no HTML sem criar seu CSS. Verifique se o JavaScript ainda
consegue ler o novo `data-theme` e explique por que o visual não está completo.

---

## Etapa 5 — Validar e transferir dados

### Objetivo

Garantir que apenas configurações válidas iniciem uma sessão.

### Campos vazios

`buscarCamposVazios()` transforma o objeto `campos` em pares de chave e valor:

```js
function buscarCamposVazios() {
  return Object.entries(campos)
    .filter(([, campo]) => campo.value.trim() === '');
}
```

`.value` lê o conteúdo do input. `.trim()` remove espaços no início e no fim.
`.filter()` mantém apenas os campos que atendem à condição.

### Feedback

`mostrarPendencias()`:

- adiciona `.is-invalid`;
- define `aria-invalid="true"`;
- monta um resumo dos campos;
- leva o foco à primeira pendência.

O botão usa `aria-disabled`, mas continua recebendo clique. Isso permite
explicar o que falta em vez de ignorar a tentativa da pessoa.

### Regras numéricas

`configurarSessaoSorteio(de, ate, qtd)` verifica:

- se os valores são inteiros;
- se o intervalo está entre `1` e `250`;
- se `de` não é maior que `ate`;
- se a quantidade está entre `1` e `50`;
- se há números suficientes no intervalo.

O HTML oferece a primeira camada com `type="number"`, `min`, `max` e `step`.
O JavaScript repete as regras porque a lógica da aplicação não deve depender
apenas da interface do navegador.

### Transferência para a apresentação

No clique de `Ir para o sorteio`:

```js
const titulo = formatarTextoExibicao(campos.titulo.value.trim());
tituloSorteio.textContent = titulo;
```

`.textContent` escreve o texto com segurança no elemento de destino. Depois,
`mostrarTelaSorteio()` alterna `is-hidden` e move o foco.

### Teste manual

Tente avançar com:

- todos os campos vazios;
- tema não selecionado;
- intervalo invertido;
- quantidade maior que o intervalo;
- valores fora dos limites;
- uma configuração válida.

### Desafio

Mude temporariamente o limite máximo de resultados para `10`. Identifique quais
partes do HTML, do JavaScript e da documentação precisam permanecer coerentes.

---

## Etapa 6 — Sortear sem repetição

### Objetivo

Usar arrays para controlar os números disponíveis e os resultados.

### Estado da sessão

O objeto `sessaoSorteio` guarda:

```js
let sessaoSorteio = {
  de: 0,
  ate: 0,
  limite: 0,
  numerosDisponiveis: [],
  numerosSorteados: []
};
```

Ao configurar uma sessão, um laço preenche o pool:

```js
for (let numero = de; numero <= ate; numero += 1) {
  sessaoSorteio.numerosDisponiveis.push(numero);
}
```

Para o intervalo de 3 a 6, o resultado será `[3, 4, 5, 6]`.

### Escolha e remoção

`sortearProximoNumero()` executa o núcleo do sorteio:

```js
const indiceAleatorio = Math.floor(
  Math.random() * sessaoSorteio.numerosDisponiveis.length
);

const [numeroEscolhido] =
  sessaoSorteio.numerosDisponiveis.splice(indiceAleatorio, 1);
```

Entenda a sequência:

1. `Math.random()` gera um decimal entre 0 e quase 1;
2. a multiplicação adapta esse valor ao tamanho do array;
3. `Math.floor()` produz um índice inteiro;
4. `splice(indice, 1)` remove exatamente um item;
5. a desestruturação captura o valor removido.

Não há repetição porque um resultado sorteado deixa de existir em
`numerosDisponiveis`.

### Teste manual

Configure o intervalo de `1` a `3` e a quantidade `3`. Conclua a sessão várias
vezes e confirme que os três valores sempre aparecem uma única vez, embora a
ordem possa mudar.

### Desafio

No Console, simule o algoritmo com um array pequeno e imprima o pool antes e
depois de cada `splice()`.

---

## Etapa 7 — Animar e controlar a sessão

### Objetivo

Separar o resultado verdadeiro do efeito visual.

O número final é escolhido antes da animação:

```js
const numeroFinal = sortearProximoNumero();
await animarNumeroSorteado(de, ate, numeroFinal);
```

Durante o efeito, `gerarNumeroAleatorio()` cria valores temporários apenas para
a apresentação. No final, `numeroFinal` é exibido.

### `Promise`, `async` e `await`

`esperar()` transforma `setTimeout()` em uma operação aguardável:

```js
function esperar(tempo) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, tempo);
  });
}
```

A função `animarNumeroSorteado()` é marcada com `async`. Cada `await` pausa a
sequência dessa função sem congelar o navegador.

### Proteção contra cliques concorrentes

Enquanto o número está girando:

- `sorteioEmAndamento` recebe `true`;
- os botões ficam desabilitados;
- uma segunda rodada não pode começar;
- ao terminar, os controles são liberados.

### Histórico e encerramento

Depois da revelação:

1. o número entra em `numerosSorteados`;
2. `adicionarNumeroAoHistorico()` cria um `<li>`;
3. o botão passa a mostrar `Sortear próximo`;
4. ao atingir o limite, `.is-complete` centraliza os resultados.

`reiniciarSessaoSorteio()` limpa os arrays, as classes, o histórico e os textos
quando a pessoa volta para a configuração.

### Movimento reduzido

O projeto consulta:

```js
window.matchMedia('(prefers-reduced-motion: reduce)');
```

Quando essa preferência está ativa, o resultado aparece diretamente. A
interface respeita pessoas que solicitam menos movimento no sistema.

### Teste manual

- tente clicar duas vezes durante a animação;
- volte à configuração depois de concluir;
- inicie uma nova sessão e confira se o histórico foi limpo;
- ative a redução de movimento no sistema ou DevTools.

### Desafio

Reduza a duração da animação alterando o array `intervalos`. Preserve a ideia de
começar rápido e desacelerar perto do resultado.

---

## Etapa 8 — Revisar como produto

### Objetivo

Perceber que uma aplicação pronta envolve mais do que a lógica principal.

### Lista de revisão

- [ ] Todos os campos possuem rótulos.
- [ ] Mensagens de erro são compreensíveis.
- [ ] O foco acompanha a troca de telas.
- [ ] A aplicação funciona apenas com teclado.
- [ ] O sorteio não repete resultados.
- [ ] Os limites são validados.
- [ ] O histórico é reiniciado entre sessões.
- [ ] Fontes e imagens carregam localmente.
- [ ] O layout funciona em janela estreita e tela grande.
- [ ] `prefers-reduced-motion` é respeitado.

### Desempenho

Os cenários usados pela interface estão em WebP. As fontes estão em WOFF2 e
usam `font-display: swap`. Não há biblioteca JavaScript nem envio de dados para
servidor.

### Limite técnico

`Math.random()` não é um gerador criptograficamente seguro. Este projeto serve
para aprendizagem, atividades educativas, eventos e dinâmicas recreativas.

### Desafio

Use Lighthouse ou as ferramentas de acessibilidade do navegador. Registre um
problema encontrado, explique seu impacto e proponha uma correção.

---

## Etapa 9 — Publicar e compartilhar

### Objetivo

Disponibilizar um projeto estático no GitHub Pages.

Siga a seção **Publicar no GitHub Pages** do `README.md`. Depois:

1. abra o endereço público;
2. execute uma sessão completa;
3. confira a aba Network do DevTools;
4. confirme que CSS, JavaScript, imagens e fontes retornam com sucesso;
5. inclua o endereço da demonstração na descrição do repositório.

### O que explicar ao apresentar o projeto

Evite mostrar apenas a tela final. Conte a história técnica:

1. o problema que o projeto resolve;
2. como as duas telas são representadas;
3. como os campos são validados;
4. como o pool evita repetições;
5. como a animação é separada do resultado verdadeiro;
6. qual melhoria você implementaria depois.

---

## Projeto final

Escolha uma evolução e implemente sem quebrar as regras atuais:

- salvar configurações com `localStorage`;
- adicionar um novo tema;
- criar um botão de reinício rápido;
- exportar o histórico;
- permitir nomes em vez de números;
- escrever testes para a validação.

Antes de programar, descreva:

- qual problema a melhoria resolve;
- quais arquivos serão alterados;
- quais estados novos serão necessários;
- como você vai testar.

## Glossário

| Termo | Significado neste projeto |
| --- | --- |
| DOM | representação do HTML que o JavaScript pode consultar e alterar |
| Seletor | texto usado para localizar um elemento, como `#titulo` |
| Evento | ação observada pelo JavaScript, como `click` ou `input` |
| Estado | informação que descreve o momento atual da interface |
| Pool | conjunto de números ainda disponíveis |
| Classe de estado | classe CSS aplicada para representar uma situação |
| Função assíncrona | função que pode aguardar uma operação sem travar a página |
| Atributo ARIA | informação adicional para tecnologias assistivas |

## Conclusão

Você não construiu apenas um gerador de números. O projeto reúne estrutura,
estilo, regras de negócio, manipulação do DOM, acessibilidade, estados e
publicação. Use os desafios para transformar a leitura em prática: mude uma
coisa por vez, teste o resultado e explique com suas próprias palavras.
