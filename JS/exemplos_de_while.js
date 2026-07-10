// let i = 0;
// while (i <= 10) {
//     console.log(i);
//     i++;
// }

//Cria um menu, opção: 1-Saudação, 2-Data, 0-Encerra
let opcao = -1;
while (opcao !== 0) {
    opcao = Number(prompt(`Digite uma opção: 1 - Saudação\n, 2 - Data de Hoje\n, 0 - Encerrar`));
    if (opcao === 1) {
        console.log("Olá Mundo");
    } else if (opcao === 2) {
        console.log(new Date().toLocaleDateString('pt-BR'));
    } else if (opcao !== 0) {
        console.log("Oplão Inválida");
    }
}

//Faça um programa que informe o saldo inicial, realize saques
//Critério de Parada é saldo nemor ou igual a zero.
let saldo = 1000;
while(saldo > 0) {
    let saque = Number(prompt(`saldo: ${saldo.toFixed(2)}\n Digite um valor para saque`));
    if (saque <= 0){
        console.log("Saque inválido");
    } else if (saque > saldo) {
        console.log("Saldo insuficiente");
    } else {
        saldo = saldo - saque; // saldo -= saque
        console.log(`Saldo atual: R$ ${saldo.toFixed(2)}`);
    }
}
console.log("Saldo zerado. Conta encerrada");

//Adivinhar o número secreto
const numeroSecreto = Math.floor(Math.random() * 100) + 1;
let chute = 0;
let tentativas = 0;
while(numeroSecreto !== chute) {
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
console.log("Acertou em", tentativas, "tentativas");
console.log(`Número secreto é: ${numeroSecreto}`);
