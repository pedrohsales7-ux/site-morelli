
// =========================================================
// DADOS
// =========================================================

const CHAVE_CARRINHO = "carrinhoMorelli";
const CHAVE_PEDIDOS = "pedidosMorelli";

// Etapas do status
const ETAPAS = [
    { nome: "Pedido confirmado" },
    { nome: "Em separação" },
    { nome: "Saiu para entrega" },
    { nome: "Entregue" }
];

// Tempo de cada etapa em minutos
// 0 = confirmado
// 1 = em separação
// 2 = saiu para entrega
// 3 = entregue

const MINUTOS_ETAPA = [0, 1, 2, 3];

// Datas demonstrativas
const DIAS_SAIDA = 1;
const DIAS_ENTREGA = 5;


// =========================================================
// SUGESTÕES DE PRODUTOS
// =========================================================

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
        nome: "Touca de tecido Decathlon",
        descricao: "Confortável e firme",
        preco: 65.40,
        imagem: "../img/touca-1.png",
        fundo: "#ffffff",
        cobrir: false,
        link: "../toucas/toucas.html"
    }

];


// =========================================================
// LOCALSTORAGE
// =========================================================

function lerLista(chave) {

    try {

        return JSON.parse(localStorage.getItem(chave)) || [];

    } catch (erro) {

        return [];

    }

}


function salvarCarrinho(itens) {

    try {

        localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(itens));

    } catch (erro) {

        console.log("Não foi possível salvar o carrinho.");

    }

}


// =========================================================
// FUNÇÕES AUXILIARES
// =========================================================

function formatarReais(valor) {

    return "R$ " + Number(valor).toFixed(2).replace(".", ",");

}


function formatarData(milissegundos) {

    return new Date(milissegundos).toLocaleDateString("pt-BR");

}


function somarDias(milissegundos, dias) {

    return milissegundos + dias * 24 * 60 * 60 * 1000;

}


// =========================================================
// CALCULAR ETAPA DO PEDIDO
// =========================================================

function etapaAtual(pedido) {

    const criadoEm = Number(pedido.criadoEm);

    // Se o pedido não possuir data válida, começa na primeira etapa
    if (!Number.isFinite(criadoEm) || criadoEm <= 0) {
        return 0;
    }

    const minutos = (Date.now() - criadoEm) / 60000;

    let etapa = 0;

    MINUTOS_ETAPA.forEach(function (limite, indice) {

        if (minutos >= limite) {

            etapa = indice;

        }

    });

    return etapa;

}


// =========================================================
// ÍCONES
// =========================================================

const ICONE_CARTAO =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
    '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/>' +
    '<path d="M2.5 10h19"/>' +
    '</svg>';


const ICONE_CAMINHAO =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M2 6h11v10H2zM13 9h4.5l3 3.5V16H13"/>' +
    '<circle cx="7" cy="17.5" r="1.8"/>' +
    '<circle cx="17" cy="17.5" r="1.8"/>' +
    '</svg>';


const ICONE_CALENDARIO =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
    '<rect x="3" y="5" width="18" height="16" rx="2.5"/>' +
    '<path d="M3 10h18M8 3v4M16 3v4"/>' +
    '</svg>';


const ICONES_STATUS = [

    // Pedido confirmado
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
    '<circle cx="12" cy="12" r="9.5"/>' +
    '<path d="M7.5 12.5l3 3 6-6.5"/>' +
    '</svg>',

    // Em separação
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5zM3 7.5l9 4.5 9-4.5M12 12v9"/>' +
    '</svg>',

    // Saiu para entrega
    ICONE_CAMINHAO,

    // Entregue
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M3 11.5 12 4l9 7.5M5.5 10v10h13V10M10 20v-5h4v5"/>' +
    '</svg>'

];


// =========================================================
// DESENHAR PEDIDOS
// =========================================================

function desenharPedido() {

    const area = document.getElementById("pedido-area");
    const entreguesArea = document.getElementById("entregues-area");

    const pedidos = lerLista(CHAVE_PEDIDOS).filter(function (pedido) {

        return pedido.itens && pedido.itens.length > 0;

    });


    // Se não houver pedidos
    if (pedidos.length === 0) {

        area.innerHTML =
            '<div class="pedido-vazio">' +
                '<p>Você ainda não tem nenhum pedido.</p>' +
                '<a href="../equipamentos/equipamentos.html">Ver produtos</a>' +
            '</div>';

        entreguesArea.innerHTML =
            '<div class="pedido-vazio">' +
                '<p>Nenhum pedido foi entregue ainda.</p>' +
            '</div>';

        return;

    }


    let pedidosAndamento = "";
    let pedidosEntregues = "";


    // Percorrer os pedidos
    pedidos.forEach(function (pedido) {

        const etapa = etapaAtual(pedido);

        const subtotal = pedido.itens.reduce(function (soma, item) {

            return soma + item.preco * item.qtd;

        }, 0);


        const textoPagamento =
            pedido.pagamento === "Boleto" ? "Aguardando" : "Aprovado";


        // =================================================
        // PRODUTOS DO PEDIDO
        // =================================================

        let htmlItens = "";

        pedido.itens.forEach(function (item) {

            htmlItens +=

                '<div class="pedido-item">' +

                    '<div class="pedido-img">' +
                        '<img src="' + item.imagem + '" alt="' + item.nome + '">' +
                    '</div>' +

                    '<div class="pedido-item-info">' +

                        '<p class="pedido-nome">' +
                            item.nome +
                        '</p>' +

                        '<p class="pedido-qtd">' +
                            'Quantidade: ' +
                            item.qtd +
                            (item.qtd === 1 ? " unidade" : " unidades") +
                        '</p>' +

                        '<p class="pedido-item-preco">' +
                            formatarReais(item.preco * item.qtd) +
                        '</p>' +

                    '</div>' +

                '</div>';

        });


        // =================================================
        // STATUS
        // =================================================

        let htmlStatus = "";

        ETAPAS.forEach(function (item, indice) {

            let classe = "status-etapa";

            if (indice < etapa) {

                classe += " feita";

            }

            if (indice === etapa) {

                classe += " atual";

            }

            htmlStatus +=

                '<li class="' + classe + '">' +

                    ICONES_STATUS[indice] +

                    '<span>' +
                        item.nome +
                    '</span>' +

                '</li>';

        });


        const foiEntregue = etapa === ETAPAS.length - 1;


        // =================================================
        // MONTAR CARTÃO DO PEDIDO
        // =================================================

        const htmlPedido =

            '<article class="pedido ' +
                (foiEntregue ? 'entregue' : '') +
            '">' +


                // INFORMAÇÕES DOS PRODUTOS
                '<div class="pedido-info">' +

                    '<div class="pedido-topo">' +

                        '<strong class="pedido-numero">' +
                            'Pedido #' + pedido.id +
                        '</strong>' +

                        '<span class="pedido-tag">' +
                            (foiEntregue ? "Entregue" : "Em andamento") +
                        '</span>' +

                    '</div>' +


                    '<div class="pedido-itens">' +
                        htmlItens +
                    '</div>' +


                    '<div class="pedido-valores">' +

                        '<div>' +
                            '<span>Produtos:</span>' +
                            '<span>' + formatarReais(subtotal) + '</span>' +
                        '</div>' +

                        '<div>' +
                            '<span>Frete:</span>' +
                            '<span>Grátis</span>' +
                        '</div>' +

                        '<div class="total">' +
                            '<span>Total:</span>' +
                            '<span>' + formatarReais(pedido.total) + '</span>' +
                        '</div>' +

                    '</div>' +

                '</div>' +


                // DATAS E PAGAMENTO
                '<div class="pedido-datas">' +

                    '<div class="pedido-data">' +

                        ICONE_CARTAO +

                        '<div>' +
                            '<small>Pagamento:</small>' +
                            '<span>' + textoPagamento + '</span>' +
                        '</div>' +

                    '</div>' +


                    '<div class="pedido-data">' +

                        ICONE_CAMINHAO +

                        '<div>' +
                            '<small>Saída:</small>' +
                            '<span>' +
                                formatarData(somarDias(pedido.criadoEm, DIAS_SAIDA)) +
                            '</span>' +
                        '</div>' +

                    '</div>' +


                    '<div class="pedido-data">' +

                        ICONE_CALENDARIO +

                        '<div>' +
                            '<small>Entrega:</small>' +
                            '<span>' +
                                formatarData(somarDias(pedido.criadoEm, DIAS_ENTREGA)) +
                            '</span>' +
                        '</div>' +

                    '</div>' +

                '</div>' +


                // STATUS DO PEDIDO
                '<div class="pedido-status">' +

                    '<h3>STATUS</h3>' +

                    '<ul class="status-lista">' +
                        htmlStatus +
                    '</ul>' +

                '</div>' +

            '</article>';


        // =================================================
        // SEPARAR PEDIDOS
        // =================================================

        if (foiEntregue) {

            pedidosEntregues += htmlPedido;

        } else {

            pedidosAndamento += htmlPedido;

        }

    });


    // =====================================================
    // MOSTRAR PEDIDOS EM ANDAMENTO
    // =====================================================

    area.innerHTML = pedidosAndamento ||

        '<div class="pedido-vazio">' +
            '<p>Você não tem pedidos em andamento.</p>' +
        '</div>';


    // =====================================================
    // MOSTRAR PEDIDOS ENTREGUES
    // =====================================================

    entreguesArea.innerHTML = pedidosEntregues ||

        '<div class="pedido-vazio">' +
            '<p>Nenhum pedido foi entregue ainda.</p>' +
        '</div>';

}


// =========================================================
// CONTADOR DO CARRINHO
// =========================================================

function atualizarContador() {

    const itens = lerLista(CHAVE_CARRINHO);

    const total = itens.reduce(function (soma, item) {

        return soma + item.qtd;

    }, 0);

    const contador = document.getElementById("contador-carrinho");

    if (contador) {

        contador.textContent = total;

    }

}


// =========================================================
// SUGESTÕES DE PRODUTOS
// =========================================================

const ICONE_CARRINHO =

    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M2 3h3l2.6 12.2a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.5L21.5 7H6"/>' +
    '<circle cx="10" cy="20.5" r="1.3"/>' +
    '<circle cx="18" cy="20.5" r="1.3"/>' +
    '</svg>';


function desenharSugestoes() {

    let html = "";

    sugestoes.forEach(function (produto) {

        html +=

            '<div class="sugestao">' +

                '<div class="sugestao-img">' +
                    '<img src="' + produto.imagem + '" alt="' + produto.nome + '">' +
                '</div>' +

                '<h4>' +
                    produto.nome +
                '</h4>' +

                '<p class="sugestao-desc">' +
                    produto.descricao +
                '</p>' +

                '<p class="sugestao-preco">' +
                    formatarReais(produto.preco) +
                '</p>' +

                '<button type="button" class="sugestao-botao" data-id="' +
                    produto.id +
                '">' +

                    ICONE_CARRINHO +

                    '<span>Adicionar ao carrinho</span>' +

                '</button>' +

            '</div>';

    });


    const lista = document.getElementById("sugestoes-lista");

    if (lista) {

        lista.innerHTML = html;

    }

}


// =========================================================
// ADICIONAR SUGESTÃO AO CARRINHO
// =========================================================

document.getElementById("sugestoes-lista").addEventListener("click", function (evento) {

    const botao = evento.target.closest(".sugestao-botao");

    if (!botao) return;


    const produto = sugestoes.find(function (item) {

        return item.id === botao.getAttribute("data-id");

    });

    if (!produto) return;


    const itens = lerLista(CHAVE_CARRINHO);

    const existente = itens.find(function (item) {

        return item.id === produto.id;

    });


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


    salvarCarrinho(itens);

    atualizarContador();


    const texto = botao.querySelector("span");

    texto.textContent = "Adicionado!";


    setTimeout(function () {

        texto.textContent = "Adicionar ao carrinho";

    }, 1200);

});


// =========================================================
// INÍCIO
// =========================================================

desenharPedido();

desenharSugestoes();

atualizarContador();


// Atualiza os status a cada segundo
setInterval(function () {

    desenharPedido();

}, 1000);
