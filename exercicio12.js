const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Digite o valor do produto: ", (valor) => {
    rl.question("Digite o percentual de desconto: ", (percentual) => {

        let valorProduto = Number(valor);
        let desconto = Number(percentual);

        let valorFinal = valorProduto - (valorProduto * desconto / 100);

        console.log("O valor final a ser pago é: R$ " + valorFinal);

        rl.close();
    });
});