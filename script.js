
/* ===== CONFIGURAÇÃO DA DATA ===== */
const dataInicio = new Date(2026, 10, 6, 19, 42, 0);

/* ===== ELEMENTOS E NAVEGAÇÃO ===== */
function mostrarTela(idTela) {
  document.querySelectorAll(".screen").forEach((tela) => {
    tela.classList.remove("active");
  });

  const telaSelecionada = document.getElementById(idTela);

  if (telaSelecionada) {
    telaSelecionada.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

/* ===== ABRIR ENVELOPE ===== */
const btnAbrirEnvelope = document.getElementById("btnAbrirEnvelope");

btnAbrirEnvelope.addEventListener("click", () => {
  if (btnAbrirEnvelope.classList.contains("opened")) {
    return;
  }

  btnAbrirEnvelope.classList.add("opened");
  btnAbrirEnvelope.disabled = true;

  setTimeout(() => {
    mostrarTela("tela1");
    btnAbrirEnvelope.disabled = false;
  }, 900);
});

/* ===== RELÓGIO E CONTADOR ===== */
function atualizarRelogioEContador() {
  const agora = new Date();

  // Atualiza o relógio no formato de 24 horas.
  const horario = agora.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  });

  document.getElementById("relogio").textContent = horario;

  // Calcula o tempo transcorrido desde o início da conversa.
  let diferenca = Math.max(0, agora.getTime() - dataInicio.getTime());

  const segundosTotais = Math.floor(diferenca / 1000);
  const dias = Math.floor(segundosTotais / 86400);
  const horas = Math.floor((segundosTotais % 86400) / 3600);
  const minutos = Math.floor((segundosTotais % 3600) / 60);
  const segundos = segundosTotais % 60;

  document.getElementById("dias").textContent = String(dias).padStart(2, "0");
  document.getElementById("horas").textContent = String(horas).padStart(2, "0");
  document.getElementById("minutos").textContent = String(minutos).padStart(2, "0");
  document.getElementById("segundos").textContent = String(segundos).padStart(2, "0");
}

// Atualiza imediatamente e depois a cada segundo.
atualizarRelogioEContador();
setInterval(atualizarRelogioEContador, 1000);

/* ===== BOTÃO SIM ===== */
document.getElementById("btnSim").addEventListener("click", () => {
  mostrarTela("tela2");
  criarCoraçoes(35);
});

/* ===== BOTÃO NÃO ===== */
const mensagensNao = [
  "Tem certeza, Yasmin? 🥺💗",
  "Pensa mais um pouquinho... ❤️",
  "Prometo tentar deixar seus dias mais felizes! 🥹",
  "Esse botão está meio suspeito... 👀💕",
  "Será que você não quer clicar no Sim? 💌"
];

let indiceMensagem = 0;

document.getElementById("btnNao").addEventListener("click", () => {
  const mensagem = document.getElementById("mensagemNao");

  mensagem.textContent = mensagensNao[indiceMensagem];

  indiceMensagem = (indiceMensagem + 1) % mensagensNao.length;
});

/* ===== PRÓXIMAS TELAS ===== */
document.getElementById("btnContinuar").addEventListener("click", () => {
  mostrarTela("tela3");
});

document.getElementById("btnPrimeiraSurpresa").addEventListener("click", () => {
  mostrarTela("telaFinal");
});

document.getElementById("btnIrParaYasmin").addEventListener("click", () => {
  mostrarTela("telaYasmin");
});

document.getElementById("btnAvancarYasmin").addEventListener("click", () => {
  mostrarTela("telaSecreta");
  criarCoraçoes(25);
});

/* ===== CORAÇÕES ANIMADOS ===== */
function criarCoraçoes(quantidade) {
  const container = document.getElementById("chuvaCoracoes");
  const simbolos = ["♥", "♡", "💗", "💕", "💖"];

  for (let i = 0; i < quantidade; i++) {
    const coracao = document.createElement("span");

    coracao.classList.add("floating-heart");
    coracao.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];

    coracao.style.left = Math.random() * 100 + "vw";
    coracao.style.fontSize = (16 + Math.random() * 22) + "px";
    coracao.style.animationDuration = (2.5 + Math.random() * 2.5) + "s";
    coracao.style.animationDelay = (Math.random() * 1.5) + "s";

    container.appendChild(coracao);

    // Remove o coração depois da animação.
    const duracao = parseFloat(coracao.style.animationDuration);
    const atraso = parseFloat(coracao.style.animationDelay);

    setTimeout(() => {
      coracao.remove();
    }, (duracao + atraso) * 1000 + 200);
  }
}
