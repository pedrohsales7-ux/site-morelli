// FILTRO DE CATEGORIAS

const botoesCategorias = document.querySelectorAll(".category-button");

const produtos = document.querySelectorAll(".product-card");


botoesCategorias.forEach(function (botao) {

    botao.addEventListener("click", function () {

        // Remove a seleção dos outros botões
        botoesCategorias.forEach(function (item) {
            item.classList.remove("active");
        });

        // Ativa o botão clicado
        botao.classList.add("active");

        // Pega a categoria selecionada
        const filtro = botao.getAttribute("data-filtro");

        // Mostra ou esconde os produtos
        produtos.forEach(function (produto) {

            const categoria = produto.getAttribute("data-categoria");

            if (filtro === "todos" || categoria === filtro) {

                produto.classList.remove("escondido");

            } else {

                produto.classList.add("escondido");

            }

        });

    });

});


// ADICIONAR AO CARRINHO
// (o carrinho fica salvo no navegador e a página carrinho.html lê daqui)

const CHAVE_CARRINHO = "carrinhoMorelli";

const botoesCarrinho = document.querySelectorAll(".add-cart");

const contadorCarrinho = document.getElementById("contador-carrinho");


function lerCarrinho() {

    try {
        return JSON.parse(localStorage.getItem(CHAVE_CARRINHO)) || [];
    } catch (erro) {
        return [];
    }

}

function salvarCarrinho(itens) {

    try {
        localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(itens));
    } catch (erro) {
        // se o navegador bloquear o armazenamento, segue mesmo assim
    }

}

function atualizarContador() {

    const total = lerCarrinho().reduce(function (soma, item) {
        return soma + item.qtd;
    }, 0);

    contadorCarrinho.textContent = total;

}

function semAcento(texto) {
    return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

// descobre em qual página de produtos estamos (pelo nome da pasta)
function nomeDaColecao() {

    const caminho = semAcento(decodeURIComponent(window.location.pathname));

    if (caminho.includes("/maios/")) return "COLEÇÃO MORELLI- MAIÔS";
    if (caminho.includes("/toucas/")) return "COLEÇÃO MORELLI- TOUCAS";
    if (caminho.includes("/oculos/")) return "COLEÇÃO MORELLI- ÓCULOS";
    if (caminho.includes("/equipamentos/")) return "COLEÇÃO MORELLI- EQUIPAMENTOS";

    return "COLEÇÃO MORELLI- PRODUTOS";

}

// pega os dados do card do produto que foi clicado e coloca no carrinho
function adicionarAoCarrinho(card) {

    const nome = card.querySelector("h2").textContent.trim();

    const preco = parseFloat(
        card.querySelector(".product-price").textContent
            .replace(/[^\d,]/g, "")
            .replace(",", ".")
    );

    const imagem = card.querySelector(".product-image img").getAttribute("src");

    const id = semAcento(nome).replace(/[^a-z0-9]+/g, "-");

    // link "Ver produto" volta para esta mesma página (ex: ../maios/maios.html)
    const partes = window.location.pathname.split("/");
    const link = "../" + partes.slice(-2).join("/");

    const itens = lerCarrinho();

    const existente = itens.find(function (item) {
        return item.id === id;
    });

    if (existente) {

        // se já está no carrinho, só aumenta a quantidade
        existente.qtd++;

    } else {

        itens.push({
            id: id,
            colecao: nomeDaColecao(),
            nome: nome,
            preco: preco,
            qtd: 1,
            imagem: imagem,
            fundo: "#eaf3f7",
            cobrir: false,
            link: link,
            selecionado: true
        });

    }

    salvarCarrinho(itens);

}


// mostra no ícone a quantidade que já está no carrinho
atualizarContador();


botoesCarrinho.forEach(function (botao) {

    botao.addEventListener("click", function () {

        adicionarAoCarrinho(botao.closest(".product-card"));

        atualizarContador();

        botao.textContent = "Adicionado!";

        setTimeout(function () {

            botao.innerHTML = "<span>＋</span> Adicionar ao carrinho";

        }, 1200);

    });

});

// FAVORITOS (coração no canto do card; a página favoritos.html lê daqui)

const CHAVE_FAVORITOS = "favoritosMorelli";

function lerFavoritos() {

    try {
        return JSON.parse(localStorage.getItem(CHAVE_FAVORITOS)) || [];
    } catch (erro) {
        return [];
    }

}

function salvarFavoritos(lista) {

    try {
        localStorage.setItem(CHAVE_FAVORITOS, JSON.stringify(lista));
    } catch (erro) {
        // se o navegador bloquear o armazenamento, segue mesmo assim
    }

}

function dadosDoProduto(card) {

    const nome = card.querySelector("h2").textContent.trim();

    return {
        id: semAcento(nome).replace(/[^a-z0-9]+/g, "-"),
        nome: nome,
        descricao: card.querySelector(".product-description").textContent.trim(),
        preco: card.querySelector(".product-price").textContent.trim(),
        imagem: card.querySelector(".product-image img").getAttribute("src")
    };

}

function marcarCoracao(botao, ativo) {

    botao.classList.toggle("ativo", ativo);
    botao.textContent = ativo ? "♥" : "♡";
    botao.setAttribute("aria-pressed", ativo ? "true" : "false");
    botao.title = ativo ? "Remover dos favoritos" : "Adicionar aos favoritos";

}

document.querySelectorAll(".product-card").forEach(function (card) {

    const produto = dadosDoProduto(card);

    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "fav-btn";
    botao.setAttribute("aria-label", "Favoritar " + produto.nome);

    marcarCoracao(botao, lerFavoritos().some(function (item) {
        return item.id === produto.id;
    }));

    botao.addEventListener("click", function () {

        let lista = lerFavoritos();

        const jaFavorito = lista.some(function (item) {
            return item.id === produto.id;
        });

        if (jaFavorito) {

            lista = lista.filter(function (item) {
                return item.id !== produto.id;
            });

        } else {

            lista.push(produto);

        }

        salvarFavoritos(lista);

        marcarCoracao(botao, !jaFavorito);

    });

    card.insertBefore(botao, card.firstChild);

});
