const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Digite o salário base do funcionário: ", (salarioBase) => {

    let n1 = Number(salarioBase)
    let salarioBonus = n1 * 1.10;


    console.log("O salário com 10% de bônus é: " + salarioBonus)
})
