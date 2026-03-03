const readline = require("readline")

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("Informe o raio do círculo: ", (valor1) => {
     
    let n1 = Number(valor1)

    console.log("A circunferência do círculo é: " + (n1 * 2 * 3,14))
})
