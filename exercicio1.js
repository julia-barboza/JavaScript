const readline = require('readline')

const rl = readline.createInterface ({
    input: process.stdin,
    output: process.stdout
})

rl.question("Insira seu nome de usuário: ", (resposta) => {
    console.log("Seja bem-vindo (a), " + resposta);
    rl.close();
})