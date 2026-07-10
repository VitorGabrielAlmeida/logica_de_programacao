//1. Sistema de depósitos: comece com saldo zero, peça depósitos enquanto o saldo for menor que R$5.000.
//Exiba o saldo final e quantos depósitos foram feitos.
let saldo = 0;
let contador = 0;
while(saldo < 5000) {
    let deposito = Number(prompt("Digite o valor para depósito"));
    saldo = saldo + deposito;
    contador++;
}
console.log(saldo);
console.log(contador);

//2. Implemente o jogo de adivinhação, mas com limite de 7 tentativas.
//Se errar todas, exiba 'Game over! O número era X'.
const numeroSecreto = Math.floor(Math.random() * 100) + 1;
let chute = 0;
let tentativas = 0;
while(numeroSecreto !== chute && tentativas < 7) {
    chute = Number(prompt("Adivinhe o número de 1 até 100"));
    tentativas++;
    if (chute < numeroSecreto) {
        console.log("Número muito baixo");
        alert("Número muito baixo");
    } else if (chute > numeroSecreto) {
        console.log("Númro muito alto");
        alert("Número muito alto");
    }
}
if (tentativas === 7) {
    console.log("GAME OVER! O número secreto era" , numeroSecreto);
} else {
console.log("Acertou em", tentativas, "tentativas");
console.log(`Número secreto é: ${numeroSecreto}`);
}

//3. Crie um menu com while: 1-Celsius para Fahrenheit, 2-Fahrenheit para celsius, 0-Sair.
//Repita até o usuário escolher 0.
//Fórmula:
//Celsius para Fahrenheit: (temperatura * 1,8) + 32.
//Fahrenheit para Celsius: (temperatura - 32) * 1,8.
let opcao = -1
while(opcao !== 0) {
    let temperaturaAtual;
    let temperatura = parseFlost(prompt("Digite a temperatura"));
    opcao = parseInt(prompt(`Digite a opção para conversão:
        1- De Celsius para Fahrenheit \n
        2- De Fahrenheit para Celsius
        0- Para sair`));
    if (opcao === 1) {
        temperaturaAtual = temperatura * 1.8 + 32;
    } else if (opcao === 2) {
        temperaturaAtual = (temperatura - 32) / 1.8;
    } else if (opcao !== 0) {
        temperaturaAtual = "Opção Inválida";
    }
    console.log("A temperatura atual é", temperaturaAtual);
}
