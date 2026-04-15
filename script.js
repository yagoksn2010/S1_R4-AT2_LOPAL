let desconto, cashback;

valor = Number(prompt("Escreva o valor da sua compra: "));

if (isNaN(valor)) { alert("voçê não digitou um número") 

} else if (valor >= 150) {
        desconto = valor - (valor * 2 / 100)
        alert(`A sua compra deu o valor de ${valor} reais e será descontado ${valor - desconto} um valor e terá um valor novo: ${desconto} `);
    } else {
        cashback = valor * 2 / 100;
        alert(`A sua compra não ultrapassou  os ${valor} reais, então você reberá um cashback no valor de: ${cashback} `)
    }