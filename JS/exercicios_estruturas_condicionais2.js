//1.Solicite a idade do usuário e informe se ele é maior de idade ou não.
let idade = Number(prompt("Digite sua idade"));
if (idade >=18) {
    console.log ("Maior de idade");
} else {
    console.log ("Menor de idade");
}

//2.Peça um número ao usuário e informe se ele é positivo ou negativo.
let numero = Number(prompt("Digite um número"));
if (numero < 0) {
    console.log ("Número positivo");
} else {
    console.log ("Número negativo")
}

//3.Peça dois números e mostre o maior deles.
let numero1 = Number(prompt("Digite um primeiro número"));
let numero2 = Number(prompt("Digite um segundo número"));
if (numero1 > numero2) {
    console.log ("Número maior");
} else if (numero1 < numero2) {
    console.log ("Número2 maior");
}
 
//4.Faça um Programa que verifique se uma letra digitada é "F" ou "M". Conforme a letra escrever:
// - F - Feminino - M - Masculino
let genero = prompt("Digite um gênero -M ou F-");
if (genero === 'F') {
    console.log ("Feminino");
} else if (genero === 'M') {
    console.log ("Masculino");
}

//5.Faça um Programa que pergunte em que turno você estuda.
//Peça para digitar -M-matutino ou -V-Vespertino ou -N-Noturno.
//Imprima a mensagem "Bom Dia!", "Boa Tarde!" ou "Boa Noite!" ou "Valor Inválido!", conforme o caso.
let turno = prompt("Digite um turno com base nas letras -M- -V- -N-");
if (turno === 'M') {
    console.log ("Matituno");
    console.log ("Bom dia");
} else if (turno === 'V') {
    console.log ("Vespertino");
    console.log ("Boa tarde");
} else if (turno === 'N') {
    console.log ("Noturno");
    console.log ("Boa noite");
} else {
    console.log ("Turno inválido");
}

//6.Faça um programa que receba um número inteiro e verifique se este número é par ou ímpar.
let numeroK = Number (prompt("Digite um número"));
if (numeroK % 2 === 0) {
    console.log ("Número Par");
} else {
    console.log ("Número ímpar");
}

//7.Peça um número de 1 a 7 e informe o dia da semana correspondente.
let dia = prompt("Digite um número entre 1 a 7 para cada dia da semana");
if (dia === '1') {
    console.log ("Segunda-Feira");
} else if (dia === '2') {
    console.log ("Terça-Feira");
} else if (dia === '3') {
    console.log ("Quarta-Feira");
} else if (dia === '4') {
    console.log ("Quinta-Feira");
} else if (dia === '5') {
    console.log ("Sexta-Feira");
} else if (dia === '6') {
    console.log ("Sábado");
} else if (dia === '7') {
    console.log ("Domingo");
} else {
    console.log ("Dia Inválido")
}

//8.Peça um número de 1 a 12 e mostre o nome do mês correspondente.
let mes = prompt("Digite um número entre 1 a 12 para cada mês do ano");
if (mes === '1') {
    console.log ("Janeiro");
} else if (mes === '2') {
    console.log ("Fevereiro");
} else if (mes === '3') {
    console.log ("Março");
} else if (mes === '4') {
    console.log ("Abril");
} else if (mes === '5') {
    console.log ("Maio");
} else if (mes === '6') {
    console.log ("Junho");
} else if (mes === '7') {
    console.log ("Julho");
} else if (mes === '8') {
    console.log ("Agosto");
} else if (mes === '9') {
    console.log ("Setembro");
} else if (mes === '10') {
    console.log ("Outubro");
} else if (mes === '11') {
    console.log ("Novembro");
} else if (mes === '12') {
    console.log ("Desembro");
} else {
    console.log ("Mes Inválido");
}

//9.Desenvolva um programa que peça o número de um mês (1 a 12).
//E informe a qual estação do ano ele pertence (considere o hemisfério sul).
let mes2 = prompt("Digite um numero de um mês do ano -1 a 12-");
if (mes2 === '1') {
    console.log ("Janeiro-Verão");
}else if (mes2 === '2') {
    console.log ("Fevereiro_Verão");
} else if (mes2 === '3') {
    console.log ("Março_Outono");
} else if (mes2 === '4') {
    console.log ("Abril-Outono");
} else if (mes2 === '5') {
    console.log ("Maio-Outubro");
} else if (mes2 === '6') {
    console.log ("Junho-Inverno");
} else if (mes2 === '7') {
    console.log ("Julho-Inverno");
} else if (mes2 === '8') {
    console.log ("Agosto-Inverno");
} else if (mes2 === '9') {
    console.log ("Setembro-Primavera");
} else if (mes2 === '10') {
    console.log ("Outubro-Primavera");
} else if (mes2 === '11') {
    console.log ("Novembro-Primavera");
} else if (mes2 === '12') {
    console.log ("Dezembro-Verão");
} else {
    console.log ("Mês e Estação Inválidos");
}
