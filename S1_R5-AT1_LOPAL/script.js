let numero;
let soma = 0;
let media = 0;
let quantidadeDeNum = -1;

while (numero != 0) {
    numero = Number(prompt("insira um número: (se caso você queira encerrar digite o número 0)"));
if (isNaN(numero)) {
    alert("você não digitou um número!");
} else {
    soma = soma + numero;
    quantidadeDeNum = quantidadeDeNum + 1;
    media = soma / quantidadeDeNum;

}
}
alert(`quantidades de números inseridos ${quantidadeDeNum} soma total: ${soma} media: ${media}`);