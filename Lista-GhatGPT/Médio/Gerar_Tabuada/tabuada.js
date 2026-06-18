/* 
Faça um projeto que:
leia um número
gere a tabuada de 1 até 10
Depois pergunte se o usuário deseja gerar outra tabuada.
*/

let num = Math.floor(Math.random() * 100 + 1)
console.log('------------')
console.log(' Tabuada')
console.log('------------')
for(let c = 1; c <= num; c++) {
    let resultado = num * c
    console.log(`${num} x ${c} = ${resultado}`)
}