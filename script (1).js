// 1. Troca de abas no menu
const abas = document.querySelectorAll('.aba');
const paineis = document.querySelectorAll('.painel');

abas.forEach(aba => {
    aba.addEventListener('click', () => {
        abas.forEach(b => b.classList.remove('ativa'));
        paineis.forEach(p => p.classList.remove('ativo'));

        aba.classList.add('ativa');
        document.getElementById(aba.dataset.alvo).classList.add('ativo');
    });
});

// 2. Alternar tema escuro/claro
document.getElementById('btn-modo').addEventListener('click', () => {
    document.body.classList.toggle('claro');
});

// 3. Expandir texto do artigo
const btnExpandir = document.getElementById('btn-expandir');
const conteudoOculto = document.getElementById('conteudo-oculto');

btnExpandir.addEventListener('click', () => {
    conteudoOculto.classList.toggle('oculto');
    btnExpandir.textContent = conteudoOculto.classList.contains('oculto')
        ? 'Continuar lendo'
        : 'Recolher texto';
});

// 4. Jogo Interativo: Quiz de Astronomia
const perguntas = [
    {
        pergunta: "1. Qual é o maior planeta do Sistema Solar?",
        opcoes: ["Saturno", "Júpiter", "Netuno", "Terra"],
        correta: 1
    },
    {
        pergunta: "2. Qual planeta é conhecido como o Planeta Vermelho?",
        opcoes: ["Vênus", "Mercúrio", "Marte", "Urano"],
        correta: 2
    },
    {
        pergunta: "3. Qual é a estrela mais próxima da Terra?",
        opcoes: ["Alpha Centauri", "Sirius", "O Sol", "Betelgeuse"],
        correta: 2
    }
];

let indice = 0;
let pontuacao = 0;

const perguntaTexto = document.getElementById('pergunta-texto');
const opcoesContainer = document.getElementById('opcoes-container');
const resultadoQuiz = document.getElementById('resultado-quiz');
const pontosSpan = document.getElementById('pontos');
const btnProxima = document.getElementById('btn-proxima');

function carregarPergunta() {
    resultadoQuiz.textContent = '';
    btnProxima.classList.add('oculto');
    opcoesContainer.innerHTML = '';

    const atual = perguntas[indice];
    perguntaTexto.textContent = atual.pergunta;

    atual.opcoes.forEach((opcao, i) => {
        const botao = document.createElement('button');
        botao.textContent = opcao;
        botao.classList.add('opcao-btn');
        botao.onclick = () => verificarResposta(i);
        opcoesContainer.appendChild(botao);
    });
}

function verificarResposta(escolhida) {
    const botoes = document.querySelectorAll('.opcao-btn');
    botoes.forEach(b => b.disabled = true);

    if (escolhida === perguntas[indice].correta) {
        pontuacao++;
        pontosSpan.textContent = pontuacao;
        resultadoQuiz.textContent = 'Resposta correta!';
    } else {
        resultadoQuiz.textContent = 'Resposta incorreta!';
    }

    btnProxima.classList.remove('oculto');
}

btnProxima.addEventListener('click', () => {
    indice++;
    if (indice < perguntas.length) {
        carregarPergunta();
    } else {
        perguntaTexto.textContent = `Fim do Quiz! Você acertou ${pontuacao} de ${perguntas.length} perguntas.`;
        opcoesContainer.innerHTML = '';
        resultadoQuiz.textContent = '';
        btnProxima.textContent = 'Jogar Novamente';
        indice = -1;
    }
});

carregarPergunta();

