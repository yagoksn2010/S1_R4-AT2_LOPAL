let numero1 = Number(prompt("digite um número:"));

if (isNaN(numero1)) {
    alert("digite um número!");
} else {
    for (let i = 1; i < 11; i = i + 1) {
        let multiplicacao = numero1 * i;

        alert(`${numero1} X ${i} = ${multiplicacao}`);

    }
}