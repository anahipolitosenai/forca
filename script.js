// PASSO 1: Criar o banco de palavras
let palavras = [
    "MARIA",
    "JOAO",
    "CECILIA",
    "BRASIL",
    "VOTUPORANGA",
    "COMPUTADOR",
    "JAVASCRIPT",
    "PYTHON",
    "ESCOLA",
    "PROGRAMACAO",
    "CHOCOLATE",
    "SORVETE",
    "MUSICA",
    "DADO",
    "FILMES",
];


let palavraSorteada;
let letrasCorretas = [];
let letrasErradas = [];
let vidas = 6;
let jogoAtivo = true;


let desenhos = [
    `
  +---+
  |   |
      |
      |
      |
      |`,
    `
  +---+
  |   |
  O   |
      |
      |
      |
`,
    `
  +---+
  |   |
  O   |
  |   |
      |
      |
`,
    `
  +---+
  |   |
  O   |
 /|   |
      |
      |
`,
    `
  +---+
  |   |
  O   |
 /|\\  |
      |
      |
`,
    `
  +---+
  |   |
  O   |
 /|\\  |
 /    |
      |
`,
    `
  +---+
  |   |
  O   |
 /|\\  |
 / \\  |
      |
`
];


function sortearPalavra() {
    let indice = Math.floor(Math.random() * palavras.length);


    return palavras[indice];
}


function mostrarPalavra() {
    let resultado = "";


    for (let letra of palavraSorteada) {
        if (letrasCorretas.includes(letra)) {
            resultado += letra + " ";
        } else {
            resultado += "_ ";
        }
    }


    document.getElementById("palavra").textContent = resultado;
}


// PASSO 6: Atualizar a tela
function atualizarTela() {
    document.getElementById("vidas").textContent = vidas;


    document.getElementById("erros").textContent =
        letrasErradas.length > 0
        ? letrasErradas.join(", ")
        : "Nenhuma";


    document.getElementById("desenho").textContent =
        desenhos[letrasErradas.length];


    mostrarPalavra();
}

function verificarLetra() {


    if (!jogoAtivo) {
        return;
    }


    let campo = document.getElementById("letra");
    let letra = campo.value.toUpperCase().trim();


    if (!/^[A-Z]$/.test(letra)) {
        alert("Digite apenas uma letra!");
        campo.value = "";
        campo.focus();
        return;
    }


    if (letrasCorretas.includes(letra) ||
        letrasErradas.includes(letra)) {
        alert("Você já tentou essa letra!");
        campo.value = "";
        campo.focus();
        return;
    }


    if (palavraSorteada.includes(letra)) {
        letrasCorretas.push(letra);
    } else {
        letrasErradas.push(letra);
        vidas--;
    }


    campo.value = "";


    atualizarTela();


    verificarFimDeJogo();


    campo.focus();
}

function verificarFimDeJogo() {


    let venceu = [...palavraSorteada].every(letra =>
        letrasCorretas.includes(letra)
    );


    if (venceu) {
        document.getElementById("mensagem").textContent =
            "🎉 PARABÉNS! VOCÊ VENCEU!";


        jogoAtivo = false;
    }


    else if (vidas === 0) {
        document.getElementById("mensagem").textContent =
            "💀 VOCÊ PERDEU! A palavra era: " + palavraSorteada;


        jogoAtivo = false;
    }


    if (!jogoAtivo) {
        document.getElementById("btn-tentar").disabled = true;
        document.getElementById("letra").disabled = true;
    }
}


// PASSO 9: Reiniciar o jogo
function reiniciarJogo() {


    vidas = 6;
    letrasCorretas = [];
    letrasErradas = [];
    jogoAtivo = true;


    palavraSorteada = sortearPalavra();


    document.getElementById("mensagem").textContent = "";
    document.getElementById("letra").value = "";
    document.getElementById("letra").disabled = false;
    document.getElementById("btn-tentar").disabled = false;


    atualizarTela();
}


// PASSO 10: Iniciar o jogo automaticamente
reiniciarJogo();