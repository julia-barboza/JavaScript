const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const cotacao = 5.00;

rl.question("Digite o valor em Reais: ", (valor) => {

    let reais = Number(valor);

    console.log("Valor em dólares: $ " + (reais/cotacao));

    rl.close();
});