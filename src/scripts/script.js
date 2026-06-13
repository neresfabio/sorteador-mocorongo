const screenConfig = document.querySelector('.screen-config');
const screenSorteio = document.querySelector('.screen-sorteio');
const btnIrSorteio = document.querySelector('#btn-ir-sorteio');
const btnVoltar = document.querySelector('.btn-voltar');
const btnComecar = document.querySelector('.bt-comecar');
const tituloSorteio = document.querySelector('.sorteio-titulo');
const subtituloSorteio = document.querySelector('.sorteio-subtitulo');
const numeroSorteado = document.querySelector('.circulo span');
const circuloSorteio = document.querySelector('.circulo');
const formFeedback = document.querySelector('#form-feedback');
const botoesTema = document.querySelectorAll('.bt-tema');
const cardTemas = document.querySelector('.card-temas');
const historicoSorteio = document.querySelector('.historico-sorteio');
const historicoLista = document.querySelector('.historico-lista');
const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)');
let sorteioEmAndamento = false;
let temaSelecionado = null;
let sessaoSorteio = {
  de: 0,
  ate: 0,
  limite: 0,
  numerosDisponiveis: [],
  numerosSorteados: []
};
const campos = {
  titulo: screenConfig.querySelector('#titulo'),
  subtitulo: screenConfig.querySelector('#subtitulo'),
  de: screenConfig.querySelector('#de'),
  ate: screenConfig.querySelector('#ate'),
  qtd: screenConfig.querySelector('#qtd')
};
const nomesCampos = {
  titulo: 'Título',
  subtitulo: 'Subtítulo',
  de: 'De',
  ate: 'Até',
  qtd: 'Quantidade'
};

function buscarCamposVazios() {
  return Object.entries(campos).filter(([, campo]) => campo.value.trim() === '');
}

function formatarTextoExibicao(texto) {
  return texto
    .toLocaleLowerCase('pt-BR')
    .replace(
      /(^|[\s-])(\p{L})/gu,
      (trecho) => trecho.toLocaleUpperCase('pt-BR')
    );
}

function limparErroCampo(nome, campo) {
  campo.classList.remove('is-invalid');
  campo.removeAttribute('aria-invalid');
}

function atualizarEstadoBotao() {
  const formularioCompleto =
    buscarCamposVazios().length === 0 && temaSelecionado !== null;

  btnIrSorteio.classList.toggle('is-disabled', !formularioCompleto);
  btnIrSorteio.setAttribute('aria-disabled', String(!formularioCompleto));

  if (formularioCompleto) {
    formFeedback.textContent = '';
  }
}

function mostrarPendencias(camposVazios, temaFaltante) {
  Object.entries(campos).forEach(([nome, campo]) => limparErroCampo(nome, campo));
  cardTemas.classList.toggle('is-invalid', temaFaltante);

  camposVazios.forEach(([nome, campo]) => {
    campo.classList.add('is-invalid');
    campo.setAttribute('aria-invalid', 'true');
  });

  const nomesFaltantes = camposVazios.map(([nome]) => nomesCampos[nome]);
  const pendencias = [];

  if (nomesFaltantes.length > 0) {
    pendencias.push(`Campos obrigatórios: ${nomesFaltantes.join(', ')}`);
  }

  if (temaFaltante) {
    pendencias.push('Selecione um tema');
  }

  formFeedback.textContent = `${pendencias.join('. ')}.`;

  if (camposVazios.length > 0) {
    camposVazios[0][1].focus();
  } else {
    botoesTema[0].focus();
  }
}

function reiniciarSessaoSorteio() {
  sessaoSorteio = {
    de: 0,
    ate: 0,
    limite: 0,
    numerosDisponiveis: [],
    numerosSorteados: []
  };

  sorteioEmAndamento = false;
  screenSorteio.classList.remove('is-complete');
  numeroSorteado.textContent = '0';
  circuloSorteio.classList.remove('is-rolling', 'is-revealed');
  numeroSorteado.classList.remove('is-changing');
  historicoLista.replaceChildren();
  historicoSorteio.hidden = true;
  btnComecar.disabled = false;
  btnComecar.textContent = 'Começar';
}

function aplicarTemaSorteio() {
  screenSorteio.classList.remove(
    'tema-arraial',
    'tema-mae',
    'tema-boas-festas',
    'tema-escola'
  );

  if (temaSelecionado !== 'padrao') {
    screenSorteio.classList.add(`tema-${temaSelecionado}`);
  }
}

function mostrarTelaConfig() {
  reiniciarSessaoSorteio();
  screenConfig.classList.remove('is-hidden');
  screenSorteio.classList.add('is-hidden');
  campos.titulo.focus();
}

function mostrarTelaSorteio() {
  screenConfig.classList.add('is-hidden');
  screenSorteio.classList.remove('is-hidden');
  btnComecar.focus();
}

function configurarSessaoSorteio(de, ate, qtd) {
  const totalDisponivel = ate - de + 1;
  const limiteMaximoSorteio = 50;
  const menorNumeroPermitido = 1;
  const maiorNumeroPermitido = 250;

  if (!Number.isInteger(de) || !Number.isInteger(ate) || !Number.isInteger(qtd)) {
    formFeedback.textContent = 'De, Até e Quantidade devem ser números inteiros.';
    return false;
  }

  if (
    de < menorNumeroPermitido ||
    ate < menorNumeroPermitido ||
    de > maiorNumeroPermitido ||
    ate > maiorNumeroPermitido
  ) {
    formFeedback.textContent =
      `Os campos De e Até devem estar entre ${menorNumeroPermitido} e ${maiorNumeroPermitido}.`;
    return false;
  }

  if (de > ate) {
    formFeedback.textContent = 'O campo De não pode ser maior que o campo Até.';
    return false;
  }

  if (qtd <= 0 || qtd > limiteMaximoSorteio) {
    formFeedback.textContent =
      `A Quantidade deve estar entre 1 e ${limiteMaximoSorteio}.`;
    return false;
  }

  if (qtd > totalDisponivel) {
    formFeedback.textContent =
      `A Quantidade não pode ultrapassar os ${totalDisponivel} números disponíveis.`;
    return false;
  }

  sessaoSorteio = {
    de,
    ate,
    limite: qtd,
    numerosDisponiveis: [],
    numerosSorteados: []
  };

  for (let numero = de; numero <= ate; numero += 1) {
    sessaoSorteio.numerosDisponiveis.push(numero);
  }

  historicoLista.replaceChildren();
  historicoSorteio.hidden = true;
  screenSorteio.classList.remove('is-complete');
  historicoSorteio.classList.remove(
    'is-medium',
    'is-large',
    'result-size-showcase',
    'result-size-large',
    'result-size-medium',
    'result-size-compact',
    'result-size-dense'
  );

  if (qtd > 30) {
    historicoSorteio.classList.add('is-large');
  } else if (qtd > 12) {
    historicoSorteio.classList.add('is-medium');
  }

  if (qtd <= 5) {
    historicoSorteio.classList.add('result-size-showcase');
  } else if (qtd <= 10) {
    historicoSorteio.classList.add('result-size-large');
  } else if (qtd <= 20) {
    historicoSorteio.classList.add('result-size-medium');
  } else if (qtd <= 35) {
    historicoSorteio.classList.add('result-size-compact');
  } else {
    historicoSorteio.classList.add('result-size-dense');
  }

  numeroSorteado.textContent = '0';
  btnComecar.disabled = false;
  btnComecar.textContent = 'Começar';
  formFeedback.textContent = '';

  return true;
}

function sortearProximoNumero() {
  const indiceAleatorio = Math.floor(Math.random() * sessaoSorteio.numerosDisponiveis.length);
  const [numeroEscolhido] = sessaoSorteio.numerosDisponiveis.splice(indiceAleatorio, 1);

  return numeroEscolhido;
}

function adicionarNumeroAoHistorico(numero) {
  const itemHistorico = document.createElement('li');
  itemHistorico.textContent = numero;
  historicoSorteio.hidden = false;
  historicoLista.append(itemHistorico);
}

function esperar(tempo) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, tempo);
  });
}

function gerarNumeroAleatorio(de, ate) {
  return Math.floor(Math.random() * (ate - de + 1)) + de;
}

async function animarNumeroSorteado(de, ate, numeroFinal) {
  if (reduzirMovimento.matches) {
    numeroSorteado.textContent = numeroFinal;
    return;
  }

  const intervalos = [
    100, 100, 100, 100, 100, 100,
    140, 140, 140, 140,
    190, 190, 190, 190,
    260, 260, 260,
    360, 360, 360,
    500, 500,
    650, 850
  ];
  const pausaAntesDaRevelacao = 720;

  circuloSorteio.classList.remove('is-revealed');
  circuloSorteio.classList.add('is-rolling');
  numeroSorteado.classList.add('is-changing');
  numeroSorteado.setAttribute('aria-live', 'off');

  for (const intervalo of intervalos) {
    numeroSorteado.textContent = gerarNumeroAleatorio(de, ate);
    await esperar(intervalo);
  }

  await esperar(pausaAntesDaRevelacao);

  numeroSorteado.classList.remove('is-changing');
  circuloSorteio.classList.remove('is-rolling');
  numeroSorteado.setAttribute('aria-live', 'polite');
  numeroSorteado.textContent = numeroFinal;
  circuloSorteio.classList.add('is-revealed');
}

Object.entries(campos).forEach(([nome, campo]) => {
  campo.addEventListener('input', () => {
    if (campo.value.trim() !== '') {
      limparErroCampo(nome, campo);
    }

    atualizarEstadoBotao();
  });
});

botoesTema.forEach((botaoTema) => {
  botaoTema.addEventListener('click', () => {
    temaSelecionado = botaoTema.dataset.theme;
    cardTemas.classList.remove('is-invalid');

    botoesTema.forEach((botao) => {
      const botaoSelecionado = botao === botaoTema;

      botao.classList.toggle('is-selected', botaoSelecionado);
      botao.setAttribute('aria-pressed', String(botaoSelecionado));
    });

    atualizarEstadoBotao();
  });
});

btnIrSorteio.addEventListener('click', () => {
  const camposVazios = buscarCamposVazios();
  const temaFaltante = temaSelecionado === null;

  if (camposVazios.length > 0 || temaFaltante) {
    mostrarPendencias(camposVazios, temaFaltante);
    return;
  }

  const titulo = formatarTextoExibicao(campos.titulo.value.trim());
  const subtitulo = formatarTextoExibicao(campos.subtitulo.value.trim());
  const de = Number(campos.de.value.trim());
  const ate = Number(campos.ate.value.trim());
  const qtd = Number(campos.qtd.value.trim());

  if (!configurarSessaoSorteio(de, ate, qtd)) return;

  tituloSorteio.textContent = titulo;
  subtituloSorteio.textContent = subtitulo;
  aplicarTemaSorteio();
  mostrarTelaSorteio();
});

btnVoltar.addEventListener("click", mostrarTelaConfig);

btnComecar.addEventListener('click', async () => {
  if (
    sorteioEmAndamento ||
    sessaoSorteio.numerosSorteados.length >= sessaoSorteio.limite
  ) return;

  sorteioEmAndamento = true;
  btnComecar.disabled = true;
  btnVoltar.disabled = true;

  const numeroAtual = sessaoSorteio.numerosSorteados.length + 1;
  btnComecar.textContent = `Sorteando ${numeroAtual} de ${sessaoSorteio.limite}...`;
  const numeroFinal = sortearProximoNumero();

  await animarNumeroSorteado(
    sessaoSorteio.de,
    sessaoSorteio.ate,
    numeroFinal
  );

  sessaoSorteio.numerosSorteados.push(numeroFinal);
  adicionarNumeroAoHistorico(numeroFinal);

  sorteioEmAndamento = false;
  btnVoltar.disabled = false;

  const sorteioConcluido =
    sessaoSorteio.numerosSorteados.length >= sessaoSorteio.limite;

  if (sorteioConcluido) {
    btnComecar.textContent = 'Sorteio concluído';
    screenSorteio.classList.add('is-complete');
    return;
  }

  btnComecar.disabled = false;
  btnComecar.textContent = 'Sortear próximo';
});

mostrarTelaConfig();
atualizarEstadoBotao();
