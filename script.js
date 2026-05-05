async function exibirValores() {
    try {

        // comando para fazera requisição dos dados da pasta
        const response = await fetch('dados.json')
        if (!response.ok) {
            throw new Error("nao e possivel carregar o arquivo json")
        }
        // converter dados
        const dados = await response.json()
        // exibir 
        console.log(dados)


        const nome = document.querySelector('#nome')
        const idade = document.querySelector('#idade')
        const status = document.querySelector('#status')
        nome.innerHTML += `<p>nome: ${dados.nome}</p>`
        idade.innerHTML += `<p>idade: ${dados.idade}</p>`
        status.innerHTML += `<p>status: ${dados.status}</p>`

    }
    catch (error) {
        console.error(error)
    }
}
exibirValores()