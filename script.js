const palavras = [
    "COMPUTADOR",
    "JAVASCRIPT",
    "FACULDADE",
    "PROGRAMACAO",
    "INTERNET"
];

const palavra =
    palavras[Math.floor(Math.random() * palavras.length)];

let exibicao = "";

for(let letra of palavra){
    exibicao += "_ ";
}

document.getElementById("palavra").innerText =
    exibicao;