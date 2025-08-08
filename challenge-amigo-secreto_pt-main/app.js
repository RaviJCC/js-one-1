//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
const listaAmigos = [];
const ulAmigos = document.getElementById("listaAmigos");
const ulResultado = document.getElementById("resultado");

// Função para adicionar amigos
function adicionarAmigo() {
    const input = document.getElementById("amigo");
    const nome = input.value.trim();

    listaAmigos.push(nome);
    atualizarLista();
}

// Atualiza a lista na tela
function atualizarLista() {
    ulAmigos.innerHTML = "";
    listaAmigos.forEach((nome) => {
        const li = document.createElement("li");
        li.textContent = nome;
        ulAmigos.appendChild(li);
    });
}

// Função para sortear amigos
function sortearAmigo() { 

    const sorteados = embaralhar([...listaAmigos]);

    ulResultado.innerHTML = "";
    ulResultado.innerHTML = "";
    const li = document.createElement("li");
    li.textContent = `Amigo Sorteado: ${sorteados[0]}`;
    ulResultado.appendChild(li);

}

// função para embaralhar o nome sorteado
function embaralhar(array) {
    const index = Math.floor(Math.random() * array.length);
    return [array[index]]; 
} 
