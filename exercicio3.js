const readline = require("readline")

const rl = readline.createInterface ({
    input: process.stdin,
    output: process.stdout
})

rl.question("Digite o valor em Celsius: ", (celsius) => {

    let n1 = Number(celsius)
    
    console.log("O valor em  Fahrenheit é: " + (n1 * 9/5 + 32))
})