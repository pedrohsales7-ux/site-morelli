// =========================================================
// DADOS (iguais ao protótipo do Figma)
// =========================================================

// o carrinho fica salvo no navegador: as páginas de produtos adicionam aqui
const CHAVE_CARRINHO = "carrinhoMorelli";

function lerCarrinho() {
    try {
        return JSON.parse(localStorage.getItem(CHAVE_CARRINHO)) || [];
    } catch (erro) {
        return [];
    }
}

function salvarCarrinho() {
    try {
        localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(itens));
    } catch (erro) {
        // se o navegador bloquear o armazenamento, segue mesmo assim
    }
}

let itens = lerCarrinho();

const sugestoes = [
    {
        id: "maio-morelli-sugestao",
        colecao: "COLEÇÃO MORELLI- MAIÔS",
        nome: "Maiô de natação Morelli",
        descricao: "Ajuste perfeito e conforto",
        preco: 129.90,
        imagem: "../img/maio-preto-1.png",
        fundo: "#ffffff",
        cobrir: false,
        link: "../maios/maios.html"
    },
    {
        id: "maio-alca-5",
        colecao: "COLEÇÃO MORELLI- MAIÔS",
        nome: "Maiô alça 5 - all black sun",
        descricao: "Suave aos treinos",
        preco: 150.50,
        imagem: "../img/maio-preto-2.png",
        fundo: "#ffffff",
        cobrir: false,
        link: "../maios/maios.html"
    },
    {
        id: "touca-decalthon",
        colecao: "COLEÇÃO DECATHLON- TOUCAS",
        nome: "Touca de tecido Decalthon",
        descricao: "Confortável e firme",
        preco: 65.40,
        imagem: "../img/touca-1.png",
        fundo: "#ffffff",
        cobrir: false,
        link: "../toucas/toucas.html"
    }
];

let etapa = "carrinho";     // "carrinho" ou "final"
let endereco = "";
let compraFinalizada = false;


// =========================================================
// ÍCONES (SVG prontos para usar dentro do HTML gerado)
// =========================================================

const ICONE_LIXEIRA = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 7H5v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7H6zm4 12H8v-9h2v9zm6 0h-2v-9h2v9zm.618-15L15 2H9L7.382 4H3v2h18V4z"/></svg>';

const ICONE_SETA = '<svg viewBox="0 0 7 9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 1l4 3.5-4 3.5"/></svg>';

const ICONE_CARRINHO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h3l2.6 12.2a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.5L21.5 7H6"/><circle cx="10" cy="20.5" r="1.3"/><circle cx="18" cy="20.5" r="1.3"/></svg>';

const ICONE_CASA = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5 1.5 11.5h3V21h5.5v-6h4v6h5.5v-9.5h3Z"/></svg>';

const ICONE_LOJA = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 3h18l1 5.5c0 1.7-1.3 3-3 3-1.2 0-2.2-.6-2.7-1.5a3.2 3.2 0 0 1-5.6 0A3.2 3.2 0 0 1 9 11.5c-1.7 0-3-1.3-3-3Zm1.5 10v8h15v-8Z"/></svg>';


// =========================================================
// FUNÇÕES AUXILIARES
// =========================================================

function formatarReais(valor) {
    return "R$ " + valor.toFixed(2).replace(".", ",");
}

function formatarReaisColado(valor) {
    return "R$" + valor.toFixed(2).replace(".", ",");
}

function precoGrande(valor) {
    const partes = valor.toFixed(2).split(".");
    return "R$ " + partes[0] + "<sup>" + partes[1] + "</sup>";
}

function itensVisiveis() {
    // na etapa final só aparecem os produtos selecionados
    return etapa === "final" ? itens.filter(function (i) { return i.selecionado; }) : itens;
}

function itensSelecionados() {
    return itens.filter(function (i) { return i.selecionado; });
}

function totalSelecionados() {
    return itensSelecionados().reduce(function (soma, i) {
        return soma + i.preco * i.qtd;
    }, 0);
}


// =========================================================
// DESENHAR A LISTA DE PRODUTOS (agrupada por coleção)
// =========================================================

function desenharLista() {

    const lista = itensVisiveis();
    const grupos = {};

    lista.forEach(function (item) {
        if (!grupos[item.colecao]) {
            grupos[item.colecao] = [];
        }
        grupos[item.colecao].push(item);
    });

    let html = "";

    Object.keys(grupos).forEach(function (colecao) {

        html += '<div class="colecao">';
        html += '<h3 class="colecao-titulo">' + colecao + ' </h3>';

        grupos[colecao].forEach(function (item) {

            html += '<div class="item" data-id="' + item.id + '">';

            html += '<input type="checkbox" class="check-input" data-acao="selecionar"' +
                (item.selecionado ? " checked" : "") +
                ' aria-label="Selecionar ' + item.nome + '">';

            html += '<div class="item-img" style="background:' + item.fundo + '">' +
                '<img src="' + item.imagem + '" alt="' + item.nome + '"' +
                (item.cobrir ? ' class="cobrir"' : "") + '></div>';

            html += '<div class="item-info">';
            html += '<p class="item-nome">' + item.nome + '</p>';

            html += '<div class="qtd-linha">' +
                '<div class="qtd">' +
                '<button type="button" data-acao="mais" aria-label="Aumentar quantidade">+</button>' +
                '<span>' + item.qtd + '</span>' +
                '<button type="button" data-acao="menos" aria-label="Diminuir quantidade">-</button>' +
                '</div>' +
                '<button type="button" class="lixeira" data-acao="remover" aria-label="Remover produto">' +
                ICONE_LIXEIRA + '</button>' +
                '</div>';

            html += '<a class="ver-produto" href="' + item.link + '">Ver produto ' + ICONE_SETA + '</a>';
            html += '</div>';

            html += '<p class="item-preco">' + precoGrande(item.preco) + '</p>';

            html += '</div>';
        });

        html += '</div>';
    });

    document.getElementById("lista-colecoes").innerHTML = html;
}


// =========================================================
// DESENHAR O RESUMO
// =========================================================

function desenharResumo() {

    let html = "";

    itensSelecionados().forEach(function (item) {
        html += '<div class="resumo-item">' +
            '<p class="resumo-item-nome">' + item.nome + '</p>' +
            '<p class="resumo-item-preco">' + formatarReaisColado(item.preco * item.qtd) + '</p>' +
            '</div>';
    });

    document.getElementById("resumo-itens").innerHTML = html;
    document.getElementById("resumo-total").textContent = formatarReais(totalSelecionados());

    // forma de pagamento e entrega escolhidas (aparecem na etapa final)
    const pagamento = document.querySelector('input[name="pagamento"]:checked');
    const entrega = document.querySelector('input[name="entrega"]:checked');

    if (pagamento) {
        const iconePag = pagamento.closest(".pag-opcao").querySelector(".icone").innerHTML;
        document.getElementById("resumo-pagamento").innerHTML = iconePag + pagamento.value;
    }

    if (entrega) {
        const iconeEnt = entrega.value === "Retirada" ? ICONE_LOJA : ICONE_CASA;
        document.getElementById("resumo-entrega").innerHTML = iconeEnt + entrega.value;
    }
}


// =========================================================
// CONTADOR DO CABEÇALHO E "SELECIONAR TODOS"
// =========================================================

function atualizarContador() {
    const total = itens.reduce(function (soma, i) { return soma + i.qtd; }, 0);
    document.getElementById("contador-carrinho").textContent = total;
}

function atualizarSelecionarTodos() {
    const caixa = document.getElementById("selecionar-todos");
    caixa.checked = itens.length > 0 && itens.every(function (i) { return i.selecionado; });
}

function atualizarTudo() {
    salvarCarrinho();
    desenharLista();
    desenharResumo();
    atualizarContador();
    atualizarSelecionarTodos();
}


// =========================================================
// ETAPAS: CARRINHO  ->  FINALIZE SUA COMPRA
// =========================================================

function aplicarEtapa() {

    const titulo = document.getElementById("titulo");
    const botao = document.getElementById("btn-principal");

    if (etapa === "final") {
        document.body.classList.remove("etapa-carrinho");
        document.body.classList.add("etapa-final");
        titulo.textContent = "FINALIZE SUA COMPRA";
        titulo.setAttribute("data-text", "FINALIZE SUA COMPRA");
        botao.textContent = compraFinalizada ? "FINALIZADO" : "FINALIZAR";
        document.title = "Finalizar compra | Morelli";
    } else {
        // saiu da etapa final: libera tudo de novo
        compraFinalizada = false;
        botao.disabled = false;
        document.body.classList.remove("compra-finalizada");
        esconderAviso();

        document.body.classList.remove("etapa-final");
        document.body.classList.add("etapa-carrinho");
        titulo.textContent = "Carrinho";
        titulo.setAttribute("data-text", "Carrinho");
        botao.textContent = "CONTINUAR";
        document.title = "Carrinho | Morelli";
    }

    atualizarTudo();
}

function lerEtapaDoEndereco() {
    // #finalizar na URL = etapa final (assim o botão "voltar" do navegador funciona)
    if (window.location.hash === "#finalizar" && itensSelecionados().length > 0) {
        etapa = "final";
    } else {
        etapa = "carrinho";
    }
}

window.addEventListener("hashchange", function () {
    lerEtapaDoEndereco();
    aplicarEtapa();
    document.querySelector(".checkout").scrollIntoView({ behavior: "smooth" });
});


// =========================================================
// BOTÃO CONTINUAR / FINALIZAR
// =========================================================

let temporizadorAviso = null;

function mostrarAviso() {
    document.getElementById("aviso-sucesso").classList.add("mostrar");
    clearTimeout(temporizadorAviso);
    temporizadorAviso = setTimeout(esconderAviso, 5000);   // some sozinho em 5s
}

function esconderAviso() {
    document.getElementById("aviso-sucesso").classList.remove("mostrar");
}

document.getElementById("aviso-fechar").addEventListener("click", esconderAviso);

document.getElementById("btn-principal").addEventListener("click", function () {

    // já finalizou: não faz nada
    if (compraFinalizada) return;

    if (itensSelecionados().length === 0) {
        alert("Selecione pelo menos um produto para continuar.");
        return;
    }

    if (etapa === "carrinho") {
        // vai para "Finalize sua compra"
        window.location.hash = "finalizar";
        return;
    }

    // ---- etapa final: registra o pedido ----
    const pedido = {
        itens: itensSelecionados(),
        total: totalSelecionados(),
        pagamento: document.querySelector('input[name="pagamento"]:checked').value,
        entrega: document.querySelector('input[name="entrega"]:checked').value,
        endereco: endereco
    };

    try {
        localStorage.setItem("pedidoMorelli", JSON.stringify(pedido));

        // histórico de pedidos (lido pela página Meus Pedidos)
        const historico = JSON.parse(localStorage.getItem("pedidosMorelli")) || [];
        historico.unshift({
            id: Math.floor(10000 + Math.random() * 90000),
            criadoEm: Date.now(),
            itens: pedido.itens,
            total: pedido.total,
            pagamento: pedido.pagamento,
            entrega: pedido.entrega,
            endereco: pedido.endereco
        });
        localStorage.setItem("pedidosMorelli", JSON.stringify(historico));

        // tira do carrinho o que foi comprado
        itens = itens.filter(function (i) { return !i.selecionado; });
        salvarCarrinho();
    } catch (erro) {
        // se o navegador bloquear o armazenamento, segue mesmo assim
    }

    // ---- trava o botão e mostra o sucesso ----
    compraFinalizada = true;
    this.disabled = true;
    this.textContent = "FINALIZADO";
    document.body.classList.add("compra-finalizada");   // mostra "Ver meus pedidos"
    atualizarContador();
    mostrarAviso();
});


// =========================================================
// CLIQUES NA LISTA (selecionar, + , - e lixeira)
// =========================================================

document.getElementById("lista-colecoes").addEventListener("click", function (evento) {

    const alvo = evento.target.closest("[data-acao]");
    if (!alvo) return;

    const linha = alvo.closest(".item");
    const item = itens.find(function (i) { return i.id === linha.getAttribute("data-id"); });
    if (!item) return;

    const acao = alvo.getAttribute("data-acao");

    if (acao === "mais") {
        item.qtd++;
    }

    if (acao === "menos" && item.qtd > 1) {
        item.qtd--;
    }

    if (acao === "remover") {
        itens = itens.filter(function (i) { return i !== item; });
    }

    if (acao === "selecionar") {
        item.selecionado = alvo.checked;
    }

    // se removeu tudo que estava selecionado na etapa final, volta para o carrinho
    if (etapa === "final" && itensSelecionados().length === 0) {
        window.location.hash = "";
        return;
    }

    atualizarTudo();

});

document.getElementById("selecionar-todos").addEventListener("change", function (evento) {

    itens.forEach(function (item) {
        item.selecionado = evento.target.checked;
    });

    atualizarTudo();

});


// =========================================================
// PAGAMENTO E ENTREGA
// =========================================================

document.querySelectorAll('input[name="pagamento"], input[name="entrega"]').forEach(function (radio) {
    radio.addEventListener("change", desenharResumo);
});

document.getElementById("btn-endereco").addEventListener("click", function () {

    const novo = prompt("Digite o endereço de entrega:", endereco);

    if (novo !== null) {
        endereco = novo.trim();
        document.getElementById("endereco-texto").textContent = endereco;
    }

});


// =========================================================
// TALVEZ VOCÊ GOSTE
// =========================================================

function desenharSugestoes() {

    let html = "";

    sugestoes.forEach(function (produto) {

        html += '<div class="sugestao">' +
            '<div class="sugestao-img"><img src="' + produto.imagem + '" alt="' + produto.nome + '"></div>' +
            '<h4>' + produto.nome + '</h4>' +
            '<p class="sugestao-desc">' + produto.descricao + '</p>' +
            '<p class="sugestao-preco">' + formatarReaisColado(produto.preco) + '</p>' +
            '<button type="button" class="sugestao-botao" data-id="' + produto.id + '">' +
            ICONE_CARRINHO + '<span>Adicionar ao carrinho</span></button>' +
            '</div>';
    });

    document.getElementById("sugestoes-lista").innerHTML = html;
}

document.getElementById("sugestoes-lista").addEventListener("click", function (evento) {

    const botao = evento.target.closest(".sugestao-botao");
    if (!botao) return;

    const produto = sugestoes.find(function (p) { return p.id === botao.getAttribute("data-id"); });
    const existente = itens.find(function (i) { return i.id === produto.id; });

    if (existente) {
        existente.qtd++;
    } else {
        itens.push({
            id: produto.id,
            colecao: produto.colecao,
            nome: produto.nome,
            preco: produto.preco,
            qtd: 1,
            imagem: produto.imagem,
            fundo: produto.fundo,
            cobrir: produto.cobrir,
            link: produto.link,
            selecionado: true
        });
    }

    atualizarTudo();

    const texto = botao.querySelector("span");
    texto.textContent = "Adicionado!";

    setTimeout(function () {
        texto.textContent = "Adicionar ao carrinho";
    }, 1200);

});


// =========================================================
// INÍCIO
// =========================================================

desenharSugestoes();
lerEtapaDoEndereco();
aplicarEtapa();
