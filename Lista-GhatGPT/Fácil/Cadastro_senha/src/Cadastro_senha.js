const senhas = ['432Wfdsa', 'fattoY2026', '2026menos2025', '123', 'letraEnumero', 'senha']
var nivelDaSenha = 0
var senhaValida = 0

function sortearSenha(listaDeSenhas) {
    const indiceAleatorio = Math.floor(Math.random() * listaDeSenhas.length)
    return listaDeSenhas[indiceAleatorio]
}
const senhaSorteada = sortearSenha(senhas)

console.log('---------------------------')
console.log(` Senha: ${senhaSorteada}`)

// Regex para maiúsculas: /[A-Z]/
// Regex para números: /\d/
const temMaiuscula = /[A-Z]/.test(senhaSorteada);
const temNumero = /\d/.test(senhaSorteada);
if(senhaSorteada.length < 8) {
    console.log(' - Não atingiu o mínimo de caracteres, que é 8.')
} else {
    console.log(' - Tamanho de senha válido!')
    senhaValida++
    nivelDaSenha++
}
if(temMaiuscula) {
    console.log(' - Há pelo menos uma letra maiúscula!')
    senhaValida++
    nivelDaSenha++
} else {
    console.log(' - Não há letra maiúscula.')
}
if(temNumero) {
    console.log(' - Tem pelo menos um número!')
    senhaValida++
    nivelDaSenha++
} else {
    console.log(' - Não há números.')
}
console.log('---------------------------')

if(senhaValida > 2) {
    console.log(' ~ SENHA VÁLIDA ~')
} else {
    console.log(' ~ SENHA INVALIDA ~')
}
if(nivelDaSenha = 1) {
    console.log(' - Nível da senha: fraco')
} else if(nivelDaSenha = 2) {
    console.log(' - Nível da senha: médio')
} else if(nivelDaSenha = 3) {
    console.log(' - Nível da senha: forte')
}
console.log('---------------------------')