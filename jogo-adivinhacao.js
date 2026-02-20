// número secreto entre 1 e 100
let numeroSecreto = Math.floor(Math.random() * 100) + 1;

// máximo de tentativas
let tentativasMax = 10;
let tentativasRestantes = tentativasMax;

// elementos da tela
const input = document.getElementById("palpite");
const botao = document.getElementById("btnChutar");
const mensagem = document.getElementById("mensagem");
const tentativasTexto = document.getElementById("tentativas");

// mostrar tentativas iniciais
tentativasTexto.textContent = "Tentativas restantes: " + tentativasRestantes;

botao.addEventListener("click", function () {
    let palpite = Number(input.value);

    // validação
    if (palpite < 1 || palpite > 100 || isNaN(palpite)) {
        mensagem.textContent = "Digite um número válido entre 1 e 100.";
        return;
    }

    // decrementa tentativas
    tentativasRestantes--;

    // comparação
    if (palpite === numeroSecreto) {
        mensagem.textContent = " Você acertou!";
        botao.disabled = true;
    } else if (tentativasRestantes === 0) {
        mensagem.textContent = " Você perdeu! O número secreto era " + numeroSecreto;
        botao.disabled = true;
    } else if (palpite < numeroSecreto) {
        mensagem.textContent = "O número secreto é maior.";
    } else {
        mensagem.textContent = "O número secreto é menor.";
    }

    // atualizar tentativas
    tentativasTexto.textContent = "Tentativas restantes: " + tentativasRestantes;

    // limpar campo
    input.value = "";
    input.focus();
});