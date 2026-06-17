/*
    Controle de Vendas

    Crie um sistema que:
    permita cadastrar vários produtos
    receba:
    nome
    preço
    quantidade vendida

    Ao final exiba:
    total vendido
    produto mais caro
    produto mais vendido
*/

console.log('-------------------------')
console.log(' Cadastro de Produtos')
console.log('-------------------------')
const nome = ['Arroz', 'feijão', 'Creatina', 'Gás', 'Short', 'Camisa', 'Tênis', 'Bola de Vôlei']
let preço = [1, 2, 3, 4, 5, 6, 7, 8]
let quantidadeVendida = [1, 2, 3, 4, 5, 6, 7, 8]

for(let posPreço in preço) {
    preço[posPreço] = Math.floor(Math.random * 150 + 1)
}
for(let posVendida in quantidadeVendida) {
    quantidadeVendida[posVendida] = Math.floor(Math.random * 300 + 1)
}

function sortearProduto(listaDeProdutos) {
    const indiceAleatorio = Math.floor(Math.random() * listaDeProdutos.length)
    return listaDeProdutos[indiceAleatorio]
}

console.log(`Nome: ${sortearProduto(nome)}`)
for(let posPreço in preço) {
    console.log(`Preço: ${preço[posPreço]}`)
}
