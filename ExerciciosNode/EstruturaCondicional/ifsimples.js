//If simples para verificar se a pessoa pode votar

const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Digite a sua idade ', (idadepessoa) => {
    let idade = idadepessoa;

    if(idade>=16) {
        console.log("Você pode votar!")
    }

rl.close();

});

