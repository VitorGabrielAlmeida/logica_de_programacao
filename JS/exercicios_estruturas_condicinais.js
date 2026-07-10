//1. Crie um programa que lê um número inteiro e exibe 'Número Positivo' se o número for maior que zero.
let numeroP = Number(prompt("Digite um número"))
if (numeroP > 0) {
    console.log("Número Positivo")
}
console.log("Fim do Programa")

//2. Crie um progrma que lê um número inteiro, e exiba se o número é par ou ímpar.
//Para condição utilize o resto da divisão(%), e para ser par o número tem que ser dividdo por 2 e resto dev ser 0.
let numeroA =  Number(prompt("Digite um número"))
if (numeroA % 2 === 0) {
    console.log("Número Par")
}else{
    console.log("Numero Ímpar")
}

//3. Crie um programa que lê dois números, exiba qual é o maior ou a mensagem "São iguais" se forem iguais.
let numero1 = Number(prompt("Digite o número 1"))
let numero2 = Number(prompt("Digite o número 2"))
if (numero1 > numero2) {
    console.log("Número 1 é maior que o número 2")
}else if (numero1 > numero2) {
    console.log("Número 2 é maior que número 1")
}else{
    console.log("Número 1 é igual ao número 2", numero1, '===', numero2)
}

//4. Crie um verificador de ano bissexto: um ano é bissexto se for divisível por 4. Exiba 'Bissexto' ou 'Não bissexto'.
let ano = Number(prompt("Digite o ano"))
if (ano % 4 === 0) {
    console.log("Ano bissexto")
}else{
    console.log("Ano não bissexto")
}

//5. Implemente o algoritmo de pedágio: um veículo paga R$4,50 (moto), R$9,00 (carro), R$13,50 (caminhão leve) ou R$18,00 (caminhão pesado).
//Leia o tipo de veículo e calcule o pedágio.
let veiculo1 = Number(prompt("Digite 1 para moto, 2 para carro, 3 para caminhão leve, 4 para caminhão pesado"))
