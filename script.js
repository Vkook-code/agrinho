const botaoTema = document.getElementById("botaoTema");
const botaoMenu = document.getElementById("botaoMenu");
const menuLinks = document.getElementById("menuLinks");

const botaoCalcular = document.getElementById("calcular");
const resultado = document.getElementById("resultado");

const iniciarQuiz = document.getElementById("iniciarQuiz");
const proximaPergunta = document.getElementById("proximaPergunta");
const reiniciarQuiz = document.getElementById("reiniciarQuiz");

const pergunta = document.getElementById("pergunta");
const alternativas = document.getElementById("alternativas");
const mensagem = document.getElementById("mensagem");
const pontuacaoTexto = document.getElementById("pontuacao");
const contadorPergunta = document.getElementById("contadorPergunta");
const progresso = document.getElementById("progresso");

let indicePergunta = 0;
let pontuacao = 0;
let respondeu = false;

const perguntas = [
  {
    texto: "1. Como a energia solar pode ajudar no uso da água no campo?",
    opcoes: [
      "Alimentando bombas e sistemas de irrigação",
      "Aumentando o desperdício de água",
      "Impedindo o uso de sensores",
      "Secando nascentes"
    ],
    correta: 0
  },
  {
    texto: "2. O que é irrigação inteligente?",
    opcoes: [
      "Molhar a plantação sem controle",
      "Usar tecnologia para aplicar água no momento certo",
      "Usar sempre a maior quantidade possível de água",
      "Irrigar apenas quando está chovendo"
    ],
    correta: 1
  },
  {
    texto: "3. Qual equipamento pode medir a umidade do solo?",
    opcoes: [
      "Sensor de umidade",
      "Lâmpada comum",
      "Caminhão",
      "Cerca elétrica"
    ],
    correta: 0
  },
  {
    texto: "4. Por que economizar água é importante?",
    opcoes: [
      "Porque a água é um recurso essencial para a vida",
      "Porque a água não tem utilidade no campo",
      "Porque a água nunca acaba em nenhuma região",
      "Porque economizar água prejudica a produção"
    ],
    correta: 0
  },
  {
    texto: "5. O que é captação de água da chuva?",
    opcoes: [
      "Desperdiçar água limpa",
      "Guardar água da chuva para uso adequado",
      "Contaminar rios",
      "Impedir que a água seja reaproveitada"
    ],
    correta: 1
  },
  {
    texto: "6. Qual prática ajuda a proteger nascentes?",
    opcoes: [
      "Retirar toda vegetação ao redor",
      "Jogar lixo próximo à água",
      "Preservar a vegetação e evitar contaminação",
      "Construir erosões perto da nascente"
    ],
    correta: 2
  },
  {
    texto: "7. Como o monitoramento digital ajuda na sustentabilidade?",
    opcoes: [
      "Mostrando dados de consumo de água e energia",
      "Impedindo o planejamento",
      "Aumentando desperdícios",
      "Eliminando a necessidade de cuidar da água"
    ],
    correta: 0
  },
  {
    texto: "8. O que significa reuso da água?",
    opcoes: [
      "Usar a água de forma inadequada",
      "Reaproveitar água tratada em atividades permitidas",
      "Descartar água limpa sem necessidade",
      "Misturar água com lixo"
    ],
    correta: 1
  },
  {
    texto: "9. Qual é uma vantagem da energia limpa?",
    opcoes: [
      "Reduzir impactos ambientais",
      "Aumentar a poluição",
      "Destruir nascentes",
      "Impedir o uso de tecnologia"
    ],
    correta: 0
  },
  {
    texto: "10. Qual conjunto representa melhor o tema energia a favor da água?",
    opcoes: [
      "Energia solar, sensores, irrigação eficiente e proteção de nascentes",
      "Desperdício, poluição e falta de planejamento",
      "Uso sem controle da água e descarte incorreto",
      "Ausência de tecnologia e desperdício de energia"
    ],
    correta: 0
  }
];

botaoTema.addEventListener("click", function () {
  document.body.classList.toggle("escuro");

  if (document.body.classList.contains("escuro")) {
    botaoTema.textContent = "Modo claro";
  } else {
    botaoTema.textContent = "Modo escuro";
  }
});

botaoMenu.addEventListener("click", function () {
  menuLinks.classList.toggle("ativo");
});

botaoCalcular.addEventListener("click", function () {
  const praticas = document.querySelectorAll(".pratica:checked");
  let pontos = 0;

  praticas.forEach(function (pratica) {
    pontos += Number(pratica.value);
  });

  let textoResultado = "";

  if (pontos <= 35) {
    textoResultado = "Ainda há poucas ações para unir energia e preservação da água.";
  } else if (pontos <= 70) {
    textoResultado = "Boas práticas já estão sendo usadas, mas ainda é possível melhorar.";
  } else {
    textoResultado = "Excelente! A energia está sendo usada a favor da água.";
  }

  resultado.textContent = `Pontuação: ${pontos} pontos — ${textoResultado}`;
});

iniciarQuiz.addEventListener("click", function () {
  iniciar();
});

reiniciarQuiz.addEventListener("click", function () {
  iniciar();
});

proximaPergunta.addEventListener("click", function () {
  if (!respondeu) {
    mensagem.textContent = "Escolha uma alternativa antes de continuar.";
    return;
  }

  indicePergunta++;

  if (indicePergunta < perguntas.length) {
    mostrarPergunta();
  } else {
    finalizarQuiz();
  }
});

function iniciar() {
  indicePergunta = 0;
  pontuacao = 0;
  respondeu = false;

  pontuacaoTexto.textContent = "Pontuação: 0";
  mensagem.textContent = "";

  mostrarPergunta();
}

function mostrarPergunta() {
  respondeu = false;
  mensagem.textContent = "";
  alternativas.innerHTML = "";

  const perguntaAtual = perguntas[indicePergunta];

  pergunta.textContent = perguntaAtual.texto;
  contadorPergunta.textContent = `Pergunta ${indicePergunta + 1} de ${perguntas.length}`;

  const porcentagem = (indicePergunta / perguntas.length) * 100;
  progresso.style.width = `${porcentagem}%`;

  perguntaAtual.opcoes.forEach(function (opcao, indice) {
    const botao = document.createElement("button");

    botao.textContent = opcao;
    botao.classList.add("alternativa");

    botao.addEventListener("click", function () {
      verificarResposta(botao, indice);
    });

    alternativas.appendChild(botao);
  });
}

function verificarResposta(botaoClicado, indiceEscolhido) {
  if (respondeu) {
    return;
  }

  respondeu = true;

  const perguntaAtual = perguntas[indicePergunta];
  const botoes = document.querySelectorAll(".alternativa");

  botoes.forEach(function (botao, indice) {
    if (indice === perguntaAtual.correta) {
      botao.classList.add("correta");
    }
  });

  if (indiceEscolhido === perguntaAtual.correta) {
    pontuacao++;
    botaoClicado.classList.add("correta");
    mensagem.textContent = "Resposta correta!";
  } else {
    botaoClicado.classList.add("errada");
    mensagem.textContent = "Resposta incorreta. A resposta correta ficou destacada.";
  }

  pontuacaoTexto.textContent = `Pontuação: ${pontuacao}`;
}

function finalizarQuiz() {
  alternativas.innerHTML = "";
  pergunta.textContent = "Quiz finalizado!";
  contadorPergunta.textContent = `Pergunta ${perguntas.length} de ${perguntas.length}`;
  progresso.style.width = "100%";

  let resultadoFinal = "";

  if (pontuacao <= 4) {
    resultadoFinal = "Continue estudando sobre energia, água e sustentabilidade.";
  } else if (pontuacao <= 7) {
    resultadoFinal = "Bom resultado! Você entendeu bem o tema.";
  } else {
    resultadoFinal = "Excelente! Você compreendeu como a energia pode ajudar a preservar a água.";
  }

  mensagem.textContent = `${resultadoFinal} Sua pontuação final foi ${pontuacao} de ${perguntas.length}.`;
}