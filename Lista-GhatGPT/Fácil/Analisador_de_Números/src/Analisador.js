let verificador = 1
let soma = 0
let maior = 0
let menor = Infinity
let quantidadeDeNumeros = 0

console.log('--------------------')
do {
    let numero = Math.floor(Math.random() * 50 - 1)
    console.log(` - Número: ${numero}`)
    soma = soma + numero
    quantidadeDeNumeros++
    if(numero > maior) {
        maior = numero
    }
    if(numero < menor) {
        menor = numero
    }
    verificador = numero
} while(verificador != 0)
let média = soma / quantidadeDeNumeros
console.log('--------------------')
console.log(` | Quantidade de números digitados: ${quantidadeDeNumeros}`)
console.log(` | Soma dos números: ${soma}`)
console.log(` | Média dos números: ${Math.floor(média)}`)
console.log(` | Maior número: ${maior}`)
console.log(` | Menor número: ${menor}`)