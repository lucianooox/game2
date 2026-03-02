// Número secreto
let numSec = Math.floor(Math.random() * 10) + 1;
console.log("Número secreto:", numSec);

// Áudios
let acerto = document.getElementById("acerto");
let erro = document.getElementById("erro");
let espera = document.getElementById("espera"); // Certifique-se de ter esse áudio no HTML
let vixi = document.getElementById("vixi");     // Certifique-se de ter esse áudio no HTML

let jogoAtivo = true;
let tentativas = 0;
let limite = 3;

document.getElementById("totalTentativas").innerText = tentativas;

// Função start atualizada com efeito de "aguardando"
function start() {
    if (!jogoAtivo) return;

    let input = document.getElementById("chute");
    let palpite = parseInt(input.value);

    if (isNaN(palpite) || palpite < 1 || palpite > 10) {
        document.getElementById("batata").innerText =
            "Digite um número entre 1 e 10!";
        return;
    }

    tentativas++;
    document.getElementById("totalTentativas").innerText = tentativas;

    // Parte nova: feedback de "aguardando resultado"
    document.getElementById("batata").innerText = "Aguardando resultado...";
    document.getElementById("cabra").src = "https://i.gifer.com/ZKZg.gif";
    espera.currentTime = 0;
    espera.play();

    // Chama verificarResultado com atraso de 1 segundo
    setTimeout(() => verificarResultado(palpite), 1000);

    input.value = "";
}

function verificarResultado(palpite) {

    // ✅ Acertou
    if (palpite === numSec) {

        document.getElementById("batata").innerText =
            "🎉 Você acertou!";
        document.getElementById("cabra").src = "https://img.freepik.com/fotos-premium/silhueta-de-um-homem-vencedor-segurando-o-premio-da-taca-do-trofeu-de-ouro_10139-262.jpg?semt=ais_hybrid&w=740&q=80";
        acerto.currentTime = 0;
        acerto.play();

        jogoAtivo = false;
        return;
    }

    // ✅ Perdeu
    if (tentativas >= limite) {

        document.getElementById("batata").innerText =
            "❌ Game Over! O número era " + numSec;
        
        document.getElementById("cabra").src = "https://www.veinerd.com/uploads/products/large/over-estampa.jpg"
        vixi.currentTime = 0;
        vixi.play();

        jogoAtivo = false;
        return;
    }

    // ✅ Continua jogando
    if (palpite < numSec) {
        document.getElementById("batata").innerText =
            "Muito baixo! Tente um número MAIOR.";
    } else {
        document.getElementById("batata").innerText =
            "Muito alto! Tente um número MENOR.";
    }
     document.getElementById("cabra").src = "https://media.istockphoto.com/id/523151561/pt/foto/peso-pesado.jpg?s=1024x1024&w=is&k=20&c=r6r5hvXl8G8FIpESRyWdUV9vxX_ZQ9N6yaIpHzL-gpg=";
    erro.currentTime = 0;
    erro.play();
}

function reset() {
    location.reload();
}