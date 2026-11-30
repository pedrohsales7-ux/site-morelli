/* =====================================================
   PRODUTOS DA LOJA MORELLI
   Os dados são carregados conforme o produto clicado.
   ===================================================== */
const PRODUTOS = {
  "maio-natacao-morelli-marinho": {
    "id": "maio-natacao-morelli-marinho",
    "name": "Maiô Natação Morelli - Marinho",
    "description": "Maiô perfeito para seus treinos.",
    "price": 89.9,
    "priceLabel": "R$ 89,90",
    "image": "../img/maio-azul.png",
    "category": "Maiôs",
    "categoryPage": "../maios/maios.html",
    "type": "maio"
  },
  "maio-de-natacao-morelli-preto": {
    "id": "maio-de-natacao-morelli-preto",
    "name": "Maiô de natação Morelli - Preto",
    "description": "Conforto e liberdade de movimento.",
    "price": 89.9,
    "priceLabel": "R$ 89,90",
    "image": "../img/maio-preto-1.png",
    "category": "Maiôs",
    "categoryPage": "../maios/maios.html",
    "type": "maio"
  },
  "maio-natacao-black-swim": {
    "id": "maio-natacao-black-swim",
    "name": "Maiô Natação - Black Swim",
    "description": "Ideal para acompanhar seus desafios.",
    "price": 99.9,
    "priceLabel": "R$ 99,90",
    "image": "../img/maio-preto-2.png",
    "category": "Maiôs",
    "categoryPage": "../maios/maios.html",
    "type": "maio"
  },
  "colecao-arena-morelli": {
    "id": "colecao-arena-morelli",
    "name": "Coleção Arena & Morelli",
    "description": "Confortável e firme.",
    "price": 89.9,
    "priceLabel": "R$ 89,90",
    "image": "../img/touca-1.png",
    "category": "Toucas",
    "categoryPage": "../toucas/toucas.html",
    "type": "outro"
  },
  "touca-adulta-silicone": {
    "id": "touca-adulta-silicone",
    "name": "Touca adulta - Silicone",
    "description": "Coleção Nabaiji e Morelli.",
    "price": 89.9,
    "priceLabel": "R$ 89,90",
    "image": "../img/touca-2.png",
    "category": "Toucas",
    "categoryPage": "../toucas/toucas.html",
    "type": "outro"
  },
  "touca-hammerhead-silicone": {
    "id": "touca-hammerhead-silicone",
    "name": "Touca HammerHead - Silicone",
    "description": "ajuste perfeito e conforto.",
    "price": 99.9,
    "priceLabel": "R$ 99,90",
    "image": "../img/touca-3.png",
    "category": "Toucas",
    "categoryPage": "../toucas/toucas.html",
    "type": "outro"
  },
  "prancha-arena-rosa": {
    "id": "prancha-arena-rosa",
    "name": "Prancha Arena - Rosa",
    "description": "Coleção Arena & Morelli.",
    "price": 89.9,
    "priceLabel": "R$ 89,90",
    "image": "../img/prancha.png",
    "category": "Equipamentos",
    "categoryPage": "../equipamentos/equipamentos.html",
    "type": "outro"
  },
  "nadadeira-pato-morelli": {
    "id": "nadadeira-pato-morelli",
    "name": "Nadadeira Pato - Morelli",
    "description": "Coleção Speedo & Morelli",
    "price": 89.9,
    "priceLabel": "R$ 89,90",
    "image": "../img/nadadeira-pato.png",
    "category": "Equipamentos",
    "categoryPage": "../equipamentos/equipamentos.html",
    "type": "outro"
  },
  "palmar-moal-morelli": {
    "id": "palmar-moal-morelli",
    "name": "Palmar moal - Morelli",
    "description": "perfeito para aprimoração",
    "price": 99.9,
    "priceLabel": "R$ 99,90",
    "image": "../img/palmar.png",
    "category": "Equipamentos",
    "categoryPage": "../equipamentos/equipamentos.html",
    "type": "outro"
  },
  "oculos-de-natacao-morelli": {
    "id": "oculos-de-natacao-morelli",
    "name": "Óculos de natação Morelli",
    "description": "ajuste perfeito e conforto.",
    "price": 89.9,
    "priceLabel": "R$ 89,90",
    "image": "../img/oculos-1.png",
    "category": "Óculos",
    "categoryPage": "../óculos/óculos.html",
    "type": "outro"
  },
  "oculos-de-natacao-glowshine": {
    "id": "oculos-de-natacao-glowshine",
    "name": "Óculos de natação - Glowshine",
    "description": "Simples e prático.",
    "price": 89.9,
    "priceLabel": "R$ 89,90",
    "image": "../img/oculos-2.png",
    "category": "Óculos",
    "categoryPage": "../óculos/óculos.html",
    "type": "outro"
  },
  "oculos-reflexivo-arena-morelli": {
    "id": "oculos-reflexivo-arena-morelli",
    "name": "Óculos reflexivo - Arena & Morelli",
    "description": "Coleção Arena & Morelli.",
    "price": 99.9,
    "priceLabel": "R$ 99,90",
    "image": "../img/oculos-3.png",
    "category": "Óculos",
    "categoryPage": "../óculos/óculos.html",
    "type": "outro"
  }
};
const CHAVE_CARRINHO = "carrinhoMorelli";
const PAGINA_CARRINHO = "../carrinho/carrinho.html";

function lerCarrinho() {
  try { return JSON.parse(localStorage.getItem(CHAVE_CARRINHO)) || []; }
  catch (erro) { return []; }
}
function salvarCarrinho(itens) {
  localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(itens));
}

/* Faixa promocional */
const track = document.getElementById("promoTrack");
if (track) {
  const TEXTO = "50% DE DESCONTO";
  const ESTRELA = `<svg viewBox="0 0 24 24"><path d="M12 0c.8 6.5 4.7 10.9 12 12-7.3 1.1-11.2 5.5-12 12-.8-6.5-4.7-10.9-12-12C7.3 10.9 11.2 6.5 12 0z"/></svg>`;
  const ITEM = `<div class="promo-item"><span>${TEXTO}</span>${ESTRELA}</div>`;
  const VELOCIDADE = 60;
  let larguraGrupo = 0, posicao = 0, ultimo = null, pausado = false;
  function montar() {
    track.innerHTML = ITEM;
    const larguraItem = track.scrollWidth;
    const quantidade = Math.ceil(window.innerWidth / larguraItem) + 1;
    const grupo = ITEM.repeat(quantidade);
    track.innerHTML = grupo + grupo;
    larguraGrupo = track.scrollWidth / 2;
  }
  function animar(agora) {
    if (ultimo === null) ultimo = agora;
    const delta = (agora - ultimo) / 1000;
    ultimo = agora;
    if (!pausado) {
      posicao -= VELOCIDADE * delta;
      if (posicao <= -larguraGrupo) posicao += larguraGrupo;
      track.style.transform = `translateX(${posicao}px)`;
    }
    requestAnimationFrame(animar);
  }
  track.parentElement.addEventListener("mouseenter", () => pausado = true);
  track.parentElement.addEventListener("mouseleave", () => pausado = false);
  window.addEventListener("resize", montar);
  document.fonts.ready.then(() => { montar(); requestAnimationFrame(animar); });
}

/* Carrega o produto selecionado */
const parametros = new URLSearchParams(window.location.search);
const slugProduto = parametros.get("produto") || "maio-natacao-morelli";
const produto = PRODUTOS[slugProduto];

if (!produto) {
  document.getElementById("nomeProduto").textContent = "Produto não encontrado";
  document.getElementById("descricaoProduto").textContent = "Não encontramos esse produto. Volte à loja e escolha outro item.";
  const botao = document.getElementById("btnComprar");
  if (botao) botao.disabled = true;
} else {
  document.title = `Morelli | ${produto.name}`;
  document.getElementById("nomeProduto").textContent = produto.name;
  document.getElementById("descricaoProduto").textContent = produto.description;
  document.getElementById("imagemProduto").src = produto.image;
  document.getElementById("imagemProduto").alt = produto.name;
  document.getElementById("precoProduto").textContent = produto.priceLabel;
  document.getElementById("categoriaProduto").textContent = produto.category;
  const linkCategoria = document.getElementById("categoriaLink");
  linkCategoria.textContent = produto.category;
  linkCategoria.href = produto.categoryPage;

  const botao = document.getElementById("btnComprar");
  botao.dataset.id = produto.id;
  botao.dataset.nome = produto.name;
  botao.dataset.preco = produto.price;
  botao.dataset.img = produto.image;

  // Apenas maiôs usam seleção de tamanho nesta versão.
  if (produto.type !== "maio") {
    document.querySelector(".infos-tamanhos").style.display = "none";
  }
}

/* Seleção de tamanho */
const botoesTamanho = document.querySelectorAll(".tamanho-opcoes button");
const avisoTamanho = document.getElementById("avisoTamanho");
let tamanhoEscolhido = null;
botoesTamanho.forEach(botao => {
  botao.addEventListener("click", () => {
    const grupo = botao.closest(".tamanho-opcoes");
    grupo.querySelectorAll("button").forEach(item => item.classList.remove("selecionado"));
    botao.classList.add("selecionado");
    tamanhoEscolhido = `${grupo.dataset.genero} ${botao.textContent.trim()}`;
    avisoTamanho.textContent = "";
  });
});

/* Levar o produto ao carrinho */
const btnComprar = document.getElementById("btnComprar");
if (btnComprar) {
  btnComprar.addEventListener("click", () => {
    if (!produto) return;
    if (produto.type === "maio" && !tamanhoEscolhido) {
      avisoTamanho.textContent = "Escolha um tamanho para continuar.";
      document.querySelector(".infos-tamanhos").scrollIntoView({behavior:"smooth",block:"center"});
      return;
    }
    const carrinho = lerCarrinho();
    const existente = carrinho.find(item => item.id === produto.id && item.tamanho === (tamanhoEscolhido || null));
    if (existente) {
      existente.qtd += 1;
      existente.selecionado = true;
    } else {
      carrinho.push({
        id: produto.id,
        colecao: `COLEÇÃO MORELLI - ${produto.category.toUpperCase()}`,
        nome: produto.name,
        preco: produto.price,
        qtd: 1,
        imagem: produto.image,
        fundo: "#ffffff",
        cobrir: false,
        link: produto.categoryPage,
        selecionado: true,
        tamanho: tamanhoEscolhido || null
      });
    }
    salvarCarrinho(carrinho);
    window.location.href = PAGINA_CARRINHO;
  });
}

/* Produtos recomendados: mantém a função já existente */
document.querySelectorAll(".botaoreco").forEach(botao => {
  botao.addEventListener("click", () => {
    if (botao.dataset.adicionado === "true") return;
    const recomendado = {
      id: botao.dataset.id,
      colecao: "COLEÇÃO MORELLI - PRODUTOS",
      nome: botao.dataset.nome,
      preco: Number(botao.dataset.preco),
      qtd: 1,
      imagem: botao.dataset.img,
      fundo: "#ffffff",
      cobrir: false,
      link: "../maios/maios.html",
      selecionado: true,
      tamanho: null
    };
    const carrinho = lerCarrinho();
    const existente = carrinho.find(item => item.id === recomendado.id);
    if (existente) existente.qtd += 1;
    else carrinho.push(recomendado);
    salvarCarrinho(carrinho);
    botao.dataset.adicionado = "true";
    botao.textContent = "Adicionado ao carrinho";
    setTimeout(() => {
      botao.textContent = "Adicionar ao carrinho";
      botao.dataset.adicionado = "false";
    }, 2000);
  });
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
