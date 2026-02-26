//Utilizando o operador lógico &&/and para verificar se o aluno está aprovado

const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Digite a sua nota: ', (nota) => {
    rl.question('Digite a sua frequência: ', (frequencia) => {

        let n = nota;
        let f = frequencia;

        if(n>6 && f>75) {
            console.log('Você está aprovado!');
        } else {
            console.log('Você está reprovado :(');
        }
    });

    rl.close();
});