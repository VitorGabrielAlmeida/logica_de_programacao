//Lista de comprar com cancelamento
// let produto = 0, total = 0, precoDoProduto = 0;
// while (true) {
//     let entradaCompra = prompt(`Produto: ${produto+1} - Digite o preço do produto ou fim para finalizar`);
//     if (entradaCompra.toLowerCase()=== 'Fim') {
//         break
//     }
//     precoDoProduto - parseFloat(entradaCompra);
//     if (isNaN(precoDoProduto) || precoDoProduto < 0) {
//         console.log("Preço Inválido");
//         continue;
//     }
//     total = total + precoDoProduto;
//     produto++;
//     console.log(`O subtotal (${produto})produto: R$${total.toFixed(2)}`);
// }
// console.log(`Total final da compra: ${total.toFixed(2)} Foram comprados ${produto} produtos`)

//Exercícios: BREAK e CONTINUE
//1. Exiba os números de 1 a 100, pulando múltiplos de 4 (continue)
// e parando no rapimeiro múltiplos de 17 maior que 50 (break).
// let numero = 0;
// for(numero = 1; numero <= 100; numero++) {
//     if (numero % 4 === 0) {
//         continue;
//     } else if (numero % 17 === 0 && numero > 50) {
//         break;
//     }
//     console.log(numero);
// }

//2. Filtro de notas: leia 10 notas com FOR. Uae CONTINUE para ignorar notas inválidas
// (< 0 ou > 10) e calcule a média apenas das válidas.
let n; soma = 0, contadorDeNotasValidas = 0, media = 0;
for (n = 1; n <= 10; n++) {
    let nota = Number(prompt("Digite uma nota"));
    if (nota < 0 || nota > 10) {
        console.log("Nota Inválida");
        continue;
    }
    soma = soma + nota;
    contadorDeNotasValidas++;
}
media = soma / contadorDeNotasValidas;
console.log(`Média é ${media}`);
