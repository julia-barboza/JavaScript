const readline = require("readline")

const rl = readline.createInterface ({
    input: process.stdin,
    output: process.stdout
})

rl.question("Digite o comprimeto da caixa: "), (comprimento) => {
    rl.question("Digite a largura da caixa: "), (largura) => {
        rl.question("Digite a altura da caixa: "), (altura) => {

            let n1 = Number(comprimento)
            let n2 = Number(largura)
            let n3 = Number(altura)

            console.log("O volume da caixa é: " + (n1 * n2 * n3))
        }
    }
}