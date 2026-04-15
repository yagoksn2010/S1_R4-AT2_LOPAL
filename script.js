let num = Number(prompt("Digite um número:"));

if (isNaN(num)) {
    alert("Você não inseriu um número!");

} else if (num % 2 == 0) {
    alert("Seu número é par!");

} else {
    alert("Seu número é impar");

}