document.addEventListener('DOMContentLoaded', function () {

    // =========================================
    // ELEMENTOS DAS TELAS
    // =========================================

    const telas = document.querySelectorAll('.form-wrapper');

    const telaCadastro = document.getElementById('tela-cadastro');
    const telaLogin = document.getElementById('tela-login');
    const telaRedefinir = document.getElementById('tela-redefinir');
    const telaCodigo = document.getElementById('tela-codigo');
    const telaInserirCodigo = document.getElementById('tela-inserir-codigo');


    // =========================================
    // FUNÇÃO PARA TROCAR DE TELA
    // =========================================

    function mostrarTela(telaAtiva) {

        telas.forEach(function (tela) {
            tela.classList.remove('ativo');
        });

        if (telaAtiva) {
            telaAtiva.classList.add('ativo');
        }

    }


    // =========================================
    // CADASTRO E LOGIN
    // =========================================

    document.getElementById('ir-para-login').addEventListener('click', function (evento) {
        evento.preventDefault();
        mostrarTela(telaLogin);
    });

    document.getElementById('ir-para-cadastro').addEventListener('click', function (evento) {
        evento.preventDefault();
        mostrarTela(telaCadastro);
    });


    // =========================================
    // RECUPERAÇÃO DE SENHA
    // =========================================

    document.querySelector('.link-esqueceu').addEventListener('click', function (evento) {
        evento.preventDefault();
        mostrarTela(telaRedefinir);
    });

    document.getElementById('voltar-para-login').addEventListener('click', function (evento) {
        evento.preventDefault();
        mostrarTela(telaLogin);
    });


    // =========================================
    // FORMULÁRIO DE CADASTRO
    // =========================================

    document.getElementById('form-cadastro').addEventListener('submit', function (evento) {

        evento.preventDefault();

        const email = document.getElementById('cad-email').value;
        const senha = document.getElementById('cad-senha').value;

        console.log('Email do cadastro:', email);
        console.log('Senha do cadastro:', senha);

        alert('A tela de cadastro está funcionando!');

    });


    // =========================================
    // FORMULÁRIO DE LOGIN
    // =========================================

    document.getElementById('form-login').addEventListener('submit', function (evento) {

        evento.preventDefault();

        const email = document.getElementById('log-email').value;
        const senha = document.getElementById('log-senha').value;

        console.log('Email do login:', email);
        console.log('Senha do login:', senha);

        alert('A tela de login está funcionando!');

    });


    // =========================================
    // REDEFINIR SENHA
    // =========================================

    document.getElementById('form-redefinir').addEventListener('submit', function (evento) {

        evento.preventDefault();

        const email = document.getElementById('red-email').value;

        if (!email) {
            alert('Digite seu email.');
            return;
        }

        mostrarTela(telaCodigo);

    });


    // =========================================
    // AVANÇAR PARA INSERIR O CÓDIGO
    // =========================================

    document.getElementById('form-codigo').addEventListener('submit', function (evento) {

        evento.preventDefault();

        mostrarTela(telaInserirCodigo);

        const primeiroDigito = document.querySelector('.digito-codigo');

        if (primeiroDigito) {
            primeiroDigito.focus();
        }

    });


    // =========================================
    // CAMPOS DO CÓDIGO
    // =========================================

    const digitosCodigo = document.querySelectorAll('.digito-codigo');

    digitosCodigo.forEach(function (input, index) {

        input.addEventListener('input', function () {

            // Permite somente números
            input.value = input.value.replace(/[^0-9]/g, '');

            // Avança para o próximo campo
            if (input.value !== '' && digitosCodigo[index + 1]) {
                digitosCodigo[index + 1].focus();
            }

        });

        input.addEventListener('keydown', function (evento) {

            // Volta para o campo anterior ao apagar
            if (evento.key === 'Backspace' && input.value === '' && digitosCodigo[index - 1]) {
                digitosCodigo[index - 1].focus();
            }

        });

    });


    // =========================================
    // CONFIRMAR CÓDIGO
    // =========================================

    document.getElementById('form-inserir-codigo').addEventListener('submit', function (evento) {

        evento.preventDefault();

        const codigoCompleto = Array.from(digitosCodigo)
            .map(function (input) {
                return input.value;
            })
            .join('');

        if (codigoCompleto.length !== 4) {
            alert('Digite os quatro números do código.');
            return;
        }

        console.log('Código digitado:', codigoCompleto);

        // Limpa os campos do código para um uso futuro
        digitosCodigo.forEach(input => input.value = '');

        // Volta para a tela de login
        mostrarTela(telaLogin);

    });


    // =========================================
    // EFEITO DOS BOTÕES
    // =========================================

    const botoes = document.querySelectorAll('.btn-entrar');

    botoes.forEach(function (botao) {

        botao.addEventListener('mousedown', function () {
            botao.classList.add('pressionado');
        });

        botao.addEventListener('mouseup', function () {
            botao.classList.remove('pressionado');
        });

        botao.addEventListener('mouseleave', function () {
            botao.classList.remove('pressionado');
        });

    });

});