// Perguntas sobre Bleach
const perguntas = [
  {
    pergunta: "Qual é o nome do protagonista de Bleach?",
    opcoes: ["Ichigo Kurosaki", "Rukia Kuchiki", "Renji Abarai", "Uryuu Ishida"],
    resposta: "Ichigo Kurosaki"
  },
  {
    pergunta: "Qual é a Zanpakutou de Ichigo?",
    opcoes: ["Zabimaru", "Zangetsu", "Senbonzakura", "Kyōka Suigetsu"],
    resposta: "Zangetsu"
  },
  {
    pergunta: "Quem é o Capitão-Comandante da Soul Society no início do anime?",
    opcoes: ["Byakuya Kuchiki", "Shunsui Kyoraku", "Sōsuke Aizen", "Genryūsai Yamamoto"],
    resposta: "Genryūsai Yamamoto"
  },
  {
    pergunta: "Qual é a raça de Uryuu Ishida?",
    opcoes: ["Shinigami", "Quincy", "Arrancar", "Hollow"],
    resposta: "Quincy"
  },
  {
    pergunta: "Qual o nome do arco em que Ichigo enfrenta os Espadas?",
    opcoes: ["Soul Society", "Fullbring", "Hueco Mundo", "Thousand-Year Blood War"],
    resposta: "Hueco Mundo"
  }
];

// Índice da pergunta
let indice = 0;

// Elementos HTML
const perguntaEl = document.getElementById("question");
const opcoesEl = document.getElementById("options");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const progressEl = document.getElementById("progress");

// Função para mostrar pergunta
function mostrarPergunta() {
  opcoesEl.innerHTML = "";
  feedbackEl.textContent = "";

  let atual = perguntas[indice];
  perguntaEl.textContent = atual.pergunta;
  progressEl.textContent = `Pergunta ${indice + 1} de ${perguntas.length}`;

  atual.opcoes.forEach(opcao => {
    let botao = document.createElement("button");
    botao.textContent = opcao;
    botao.classList.add("option-btn");

    botao.onclick = function() {
      if (opcao === atual.resposta) {
        feedbackEl.textContent = "✅ Correto!";
        feedbackEl.style.color = "green";
      } else {
        feedbackEl.textContent = "❌ Errado! Resposta certa: " + atual.resposta;
        feedbackEl.style.color = "red";
      }
    };

    opcoesEl.appendChild(botao);
  });
}

// Botão próxima
nextBtn.onclick = function() {
  indice++;
  if (indice < perguntas.length) {
    mostrarPergunta();
  } else {
    perguntaEl.textContent = "🏆 Fim do Quiz!";
    opcoesEl.innerHTML = "";
    feedbackEl.textContent = "Parabéns, você concluiu o quiz de Bleach!";
    nextBtn.style.display = "none";
    progressEl.textContent = "";
  }
};

// Inicia primeira pergunta
mostrarPergunta();