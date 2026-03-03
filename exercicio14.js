const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Digite o valor em dólares ($): ", (valorDolar) => {
    rl.question("Digite a cotação atual do dólar: ", (cotacao) => {

        let dolares = Number(valorDolar);
        let taxa = Number(cotacao);


        console.log("Valor em reais: R$ " + (dolares * taxa));

        rl.close();
    });
});