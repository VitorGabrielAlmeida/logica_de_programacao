//FOR
let i;
console.log("Incremento");
for (i = 0; i <= 5; i++) {
    console.log("Iteração : ", i);
}
console.log("\n");
console.log("Decremento");
for (i = 5; i >= 0 ; i --) {
    console.log("Iteração; ", i);
}
console.log("Números pares 0 até 100");
for (i = 0; i <= 100; i += 2) {
    console.log(i)
}

//OU
for (i = 0; i <=100; i++) {
    if (i % 2 === 0){
        console.log(i);
    }
}
console.log("Números ímpares 1 até 99");
for(i = 1; i <= 100; i += 2) {
    console.log(i)
}

//TABUADA
console.log("Tabuada do 7");
let numero = 7;
let resultado;
for (i = 0; i <= 10; i++) {
    resultado = numero * i;
    console.log(numero, "x", i, "=", resultado);
}
console.log("Fatorial 1 até infinito");
let n = 10;
let fatorial = 1;
for (i = 2; i <= n; i++) {
    fatorial = fatorial * i;
    //fatorial *= i;
}
console.log(`Fatorial de ${n} = ${fatorial}`);
//console.log("Fatorial de ", n, "=", fatorial);
console.log("\n");
console.log("Soma e Média de N números");
let num = 3;
let soma = 0;
for (i = 1; i <= num; i++) {
    let valor = Number(prompt(`Digite o ${1}º número:`));
    soma += valor;
    //soma = soma + valor;
}
media = soma /num;
console.log(`O resultado da soma é: ${soma}`);
console.log(`A mmédia é ${media.toFixed(2)}`);
