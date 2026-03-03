const readline = require("readline")

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("Digite o consumo em kWh: "), (consumo) => {
    rl.question("DIgite o valor do kWh: "), (Valor_Kwh) => {

        let n1 = Number(consumo)
        let n2 = Number(Valor_Kwh)

        console.log("O total da conta é: " + (n1 * n2))
    }
}