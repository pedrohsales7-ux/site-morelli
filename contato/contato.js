// FORMULÁRIO DE CONTATO

const formulario = document.querySelector("#formContato");

const feedback = document.querySelector("#feedback");


formulario.addEventListener("submit", function(event) {

    // Impede o envio padrão
    event.preventDefault();


    // Pega os valores dos campos
    const nome = document.querySelector("#nome").value.trim();

    const email = document.querySelector("#email").value.trim();

    const mensagem = document.querySelector("#mensagem").value.trim();


    // E-mail de destino
    const emailDestino = "contato@morelli.com.br";


    // Assunto
    const assunto = encodeURIComponent("Contato pelo site Morelli");


    // Corpo do e-mail
    const corpo = encodeURIComponent(

        "Nome: " + nome +

        "\nE-mail: " + email +

        "\n\nMensagem:\n" + mensagem

    );


    // Mostra o aviso
    feedback.textContent = "Abrindo seu aplicativo de e-mail...";


    // Abre o aplicativo de e-mail
    window.location.href =

        "mailto:" + emailDestino +

        "?subject=" + assunto +

        "&body=" + corpo;

});

/* CONTADOR DO CARRINHO NO CABEÇALHO (mesma leitura das outras páginas) */
(function () {
    var contador = document.getElementById("contador-carrinho");
    if (!contador) return;
    try {
        var itens = JSON.parse(localStorage.getItem("carrinhoMorelli")) || [];
        contador.textContent = itens.reduce(function (soma, item) { return soma + (item.qtd || 0); }, 0);
    } catch (erro) { }
})();
