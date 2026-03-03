const readline = require("readline")

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("Informe o peso: ", (valor1) => {
    rl.question("Informe a altura: ", (valor2) => {

        let n1 = Number(valor1)
        let n2 = Number(valor2)

        console.log("O Índice de Massa Corporal é: " +  (n1 / (n2 * n2)))
    })
})