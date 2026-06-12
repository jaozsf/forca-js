const palavras = [
    "COMPUTADOR",
    "JAVASCRIPT",
    "FACULDADE",
    "PROGRAMACAO",
    "INTERNET"
];

const palavra =
    palavras[Math.floor(Math.random() * palavras.length)];

let letrasCorretas = [];
let erros = 0;

function atualizarTela() {

    let exibicao = "";

    for (let letra of palavra) {

        if (letrasCorretas.includes(letra)) {
            exibicao += letra + " ";
        } else {
            exibicao += "_ ";
        }

    }

    document.getElementById("palavra").innerText = exibicao;

    document.getElementById("tentativas").innerText =
        `Erros: ${erros}/6`;

    if (!exibicao.includes("_")) {
        document.getElementById("mensagem").innerText =
            "Você venceu!";
    }

    if (erros >= 6) {
        document.getElementById("mensagem").innerText =
            `Você perdeu! A palavra era ${palavra}`;
    }
}

function tentar() {

    let exibicaoAtual = "";

    for (let letra of palavra) {
        if (letrasCorretas.includes(letra)) {
            exibicaoAtual += letra;
        } else {
            exibicaoAtual += "_";
        }
    }

    if (erros >= 6 || !exibicaoAtual.includes("_")) {
        return;
    }

    let letra =
        document.getElementById("letra")
        .value
        .toUpperCase();

    document.getElementById("letra").value = "";

    if (!letra) {
        return;
    }

    if (palavra.includes(letra)) {

        if (!letrasCorretas.includes(letra)) {
            letrasCorretas.push(letra);
        }

    } else {
        erros++;
    }

    atualizarTela();
}

atualizarTela();