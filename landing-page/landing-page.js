/* ===== CARROSSEL DE DEPOIMENTOS (rotação circular) ===== */
const trilho = document.getElementById('carrosselTrilho');
const DURACAO = 600; // ms, igual ao resto do site

let girando = false;

function girar(direcao) {
    if (girando) return;
    girando = true;

    const cards = [...trilho.children];

    // 1) posição de cada card ANTES de mudar a ordem
    const antes = cards.map(card => card.getBoundingClientRect().left);

    // 2) muda a ordem no HTML
    if (direcao === 'direita') {
        trilho.prepend(trilho.lastElementChild);   // último vai para o início
    } else {
        trilho.append(trilho.firstElementChild);   // primeiro vai para o fim
    }

    // 3) coloca cada card visualmente onde ele estava antes
    cards.forEach((card, i) => {
        const depois = card.getBoundingClientRect().left;
        card.style.transition = 'none';
        card.style.transform = `translateX(${antes[i] - depois}px)`;
    });

    trilho.offsetWidth; // força o navegador a aplicar o estilo acima

    // 4) anima até a nova posição
    cards.forEach(card => {
        card.style.transition = `transform ${DURACAO}ms cubic-bezier(0.65, 0, 0.35, 1)`;
        card.style.transform = '';
    });

    // 5) limpa tudo quando a animação termina
    setTimeout(() => {
        cards.forEach(card => (card.style.transition = ''));
        girando = false;
    }, DURACAO);
}

document.getElementById('setaDir').addEventListener('click', () => girar('direita'));
document.getElementById('setaEsq').addEventListener('click', () => girar('esquerda'));


/* ===== HERO: ABRIR / FECHAR ===== */
document.addEventListener('DOMContentLoaded', () => {
    const heroWrap = document.getElementById('heroWrap');
    const heroToggle = document.getElementById('heroToggle');
    if (!heroWrap || !heroToggle) return;

    heroToggle.addEventListener('click', () => {
        const fechado = heroWrap.classList.toggle('fechado');
        heroToggle.setAttribute('aria-expanded', !fechado);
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
