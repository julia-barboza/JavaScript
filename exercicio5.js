const readline = require("readline")

const rl = readline.createInterface ({
    input: process.stdin,
    output: process.stdout
})

rl.question("Informe a base do retângulo: ", (valor1) => {
    rl.question("Informe a altura do retângulo: ", (valor2)=> {

        let n1 = Number(valor1)
        let n2 = Number(valor2)

        console.log("A área do retângulo é: " + (n1*n2))

    })
})