// //1. **Contagem progressiva**
// //- Faça um programa que imprima na tela os números de 1 a 20, um abaixo do outro.
// //- Depois modifique o programa para que ele mostre os números um ao lado do outro utilize o `\t`.
// let i = 1;
// let resultado = "";
// while (i <= 20) {
//     resultado += i + "\t";
//     i++;
// }
// console.log(resultado);

// //2. **Contagem regressiva**
// //- Faça programa que imprima na tela a contagem regressiva de 10 até 1, um abaixo do outro.
// let contagem = 10;
// while (contagem >= 1) {
//     console.log(contagem);
//     contagem--;
// }

//3. **Tabuada**
//- Desenvolva um programa que mostre a tabuada do número 5.
//- Considere que a tabuada vai do `0 x 5` ao `10 x 5`.
console.log("Tabuada do 5");
let numero = 5;
let resultado;
for (i = 0; i <= 10; i++) {
    resultado = numero * i;
    console.log(numero, "x", i, "=", resultado);
}

//4. **Loja de R$ 1,99 do seu Manoel Joaquim**
// - O Sr. Manoel Joaquim possui uma grande loja de artigos de R$ 1,99, com cerca de 10 caixas. 
//Para agilizar o cálculo de quanto cada cliente deve pagar ele desenvolveu um tabela que contém o número de itens que o cliente comprou e ao lado o valor da conta. 
//Desta forma a atendente do caixa precisa apenas contar quantos itens o cliente está levando e olhar na tabela de preços. 
//Você foi contratado para desenvolver o programa que monta esta tabela de preços, que conterá os preços de 1 até 50 produtos, conforme o exemplo abaixo:
// `Lojas Quase Dois - Tabela de preços: 1 - R$ 1.99, 2 - R$ 3.98, ... , 50 - R$ 99.50`
let produtos;
let preco;
for (produtos = 1; produtos <= 50; produtos++) {
    preco = produtos * 1.99;
    console.log("Quantidade de produtos:", produtos, "Valor:", preco, "R$");
}
