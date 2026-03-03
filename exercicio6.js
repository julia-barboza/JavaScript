const readline = require("readline")

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("Informe a primeira nota: ", (nota1) =>{
    rl.question("Informe a segunda nota: ", (nota2) => {
        rl.question("Informe a terceirs nota: ", (nota3) => {

            let n1 = Number(nota1)
            let n2 = Number(nota2)
            let n3 = Number(nota3)

            console.log("A média das notas é: " + ((n1 + n2 + n3) / 3))
        })
    })
})