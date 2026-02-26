//Utilizando o ForEach para apresentar os números pares dentro de um array

const numeros = [17, 15, 30, 12, 2, 6, 9];

numeros.forEach(numeros => {
     if(numeros % 2 == 0) {
        console.log(numeros);
     }

});