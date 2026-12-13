
// Identificar os elementos do HTML

const titulo = document.getElementById("titulo");
const descricao = document.getElementById("descricao");
const botao = document.getElementById("buttao");
const lista = document.getElementById("lista");

// Adicionar anotação

botao.addEventListener("click", function() {

    // Verificar campos vazios

    if (titulo.value.trim() === "" ||
        descricao.value.trim() === "") {

        alert("Preencha todos os campos!");
        return;
    }

    // Criar a anotação

    const nota = document.createElement("div");
    nota.classList.add("nota");

    // Criar o título

    const h3 = document.createElement("h3");
    h3.textContent = titulo.value;

    // Criar a descrição

    const p = document.createElement("p");
    p.textContent = descricao.value;
    // Criar data e hora da anotação

    const data = document.createElement("small");

    const agora = new Date();

    data.textContent = "Criado em: " +
    agora.toLocaleDateString("pt-BR") + " às " +
    agora.toLocaleTimeString("pt-BR");

    data.classList.add("data");

    // Criar botão de excluir

    const excluir = document.createElement("button");
    excluir.textContent = "Excluir";

    excluir.addEventListener("click", function() {
        nota.remove();
    });

    // Inserir os elementos na anotação

    nota.appendChild(h3);
    nota.appendChild(p);
    nota.appendChild(data);
    nota.appendChild(excluir);

    // Exibir a anotação

    lista.appendChild(nota);

    // Limpar os campos

    titulo.value = "";
    descricao.value = "";

});
if ("serviceWorker" in navigator) {

    navigator.serviceWorker.register("./sw.js")
        .then(() => {
            console.log("PWA registrado!");
        })
        .catch(erro => {
            console.log("Erro no PWA:", erro);
        });

}