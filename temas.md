# Temas Visuais

## Ideia central

Cada tema e um pacote fechado de identidade visual.

O usuario nao altera cores, fontes, fundos ou decoracoes. Ele escolhe o tema e informa apenas o conteudo do sorteio.

## Anatomia de um tema

```text
themes/
  arraial-tapajonico/
    preview.png
    background-desktop.png
    background-mobile.png
    config.json
```

## Papel das imagens

As imagens de cenario devem criar ambiente, nao carregar o conteudo principal.

Textos, numeros e botoes ficam em HTML por cima da imagem. Isso preserva:

- legibilidade;
- responsividade;
- acessibilidade;
- facilidade de manutencao;
- reutilizacao do mesmo tema com textos diferentes.

## Contrato sugerido de `config.json`

```json
{
  "id": "arraial-tapajonico",
  "name": "Arraial Tapajonico",
  "background": {
    "desktop": "background-desktop.png",
    "mobile": "background-mobile.png",
    "preview": "preview.png"
  },
  "colors": {
    "text": "#fff7e6",
    "accent": "#f2b705",
    "button": "#c2410c",
    "surface": "rgba(44, 24, 16, 0.72)"
  },
  "typography": {
    "title": "display",
    "body": "sans"
  },
  "number": {
    "shape": "circle",
    "style": "paper"
  }
}
```

## Tema: Arraial Tapajonico

Uso:

- festas juninas;
- arraiais;
- rifas de escola;
- eventos comunitarios.

Direcao visual:

- bandeirinhas;
- textura de papel;
- madeira;
- paleta quente;
- clima de festa simples e bonita.

Evitar:

- excesso de elementos;
- caricatura regional;
- fundo poluido atras do numero.

Implementacao:

- o botao `Padrão` usa `data-theme="padrao"` e mantém o cenario Mocorongo sem imagem;
- botao da configuracao usa `data-theme="arraial"`;
- a selecao e guardada no JavaScript como `temaSelecionado`;
- nenhuma opcao começa selecionada, pois a escolha de tema e obrigatoria;
- sem uma escolha, o botao de avancar permanece visualmente inativo;
- ao entrar na apresentacao, a tela recebe `.tema-arraial`;
- o cenario usa `assets/optimized/festa-junina.webp`;
- a imagem usa `background-size: cover` e `background-position: center`;
- uma camada escura semitransparente preserva a leitura dos textos;
- circulo, historico e botao usam vermelho queimado, laranja e amarelo;
- `Mês das Mães` usa `assets/optimized/mes-maes.webp` com rosa, vinho e tons claros;
- `Escola` usa `assets/optimized/educacao.webp` com azul, amarelo e laranja;
- `Boas Festas` usa `assets/optimized/boas-festas.webp` com verde, vermelho e dourado.

Tipografia dos cenarios:

- `Padrão`: Sora, alinhada ao site institucional da Mocorongo Tech;
- `Arraial`: Bree Serif, com personalidade popular sem perder leitura;
- `Mês das Mães`: Playfair Display, elegante e delicada;
- `Boas Festas`: Cinzel, classica e cerimonial;
- `Escola`: Fredoka, amigavel e ludica;
- controles, numeros e textos funcionais permanecem em Inter.

Todas as familias sao servidas localmente em WOFF2 com `font-display: swap`.

Contrato pratico:

```text
data-theme="arraial"
        |
        v
temaSelecionado = "arraial"
        |
        v
.screen-sorteio.tema-arraial
        |
        v
assets/optimized/festa-junina.webp
```

Os outros cenarios seguem o mesmo contrato:

```text
data-theme="padrao"    -> visual Mocorongo sem imagem
data-theme="mae"       -> .tema-mae       -> assets/optimized/mes-maes.webp
data-theme="escola"    -> .tema-escola    -> assets/optimized/educacao.webp
data-theme="boas-festas" -> .tema-boas-festas -> assets/optimized/boas-festas.webp
```

## Tema: Aniversario Infantil

Uso:

- aniversarios;
- brincadeiras;
- sorteios infantis.

Direcao visual:

- formas simples;
- cores alegres;
- baloes e confetes;
- numero grande e muito legivel.

Evitar:

- visual de personagem licenciado;
- divisao rigida de menino/menina no MVP;
- excesso de brilho.

## Tema: Neutro Mocorongo

Uso:

- qualquer sorteio;
- lojas;
- eventos pequenos;
- demonstracao da ferramenta.

Direcao visual:

- visual limpo;
- tons inspirados em rio, mata e por do sol;
- grafismos discretos;
- assinatura sutil da Mocorongo Tech.

Evitar:

- slogan geografico forcado;
- visual institucional demais;
- cara de painel corporativo frio.

## Regra de qualidade

Um tema so entra no catalogo se:

- o numero continua legivel em celular e desktop;
- o titulo nao briga com o fundo;
- a imagem funciona com textos curtos e medios;
- a tela parece pronta para ser projetada;
- o tema tem identidade propria sem exigir explicacao.
