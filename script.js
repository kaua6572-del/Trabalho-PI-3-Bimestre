const acoesODS = [
    {
        ods: "14",
        icone: "🌱",
        titulo: "Reflorestar Margens",
        descricao: "Recuperar a vegetação nativa perto de rios e nascentes para conter a erosão do solo."
    },
    {
        ods: "14",
        icone: "♻️",
        titulo: "Reduzir Resíduos Plásticos",
        descricao: "Evitar que materiais plásticos e lixo cheguem aos oceanos através de rios."
    },
    {
        ods: "6",
        icone: "🚰",
        titulo: "Tratar Esgoto Doméstico",
        descricao: "Garantir saneamento básico para proteger a qualidade da água doce."
    },
    {
        ods: "15",
        icone: "🌾",
        titulo: "Agricultura Sustentável",
        descricao: "Evitar o uso excessivo de defensivos que contaminam o lençol freático."
    },
    {
        ods: "6",
        icone: "🔎",
        titulo: "Monitoramento Constante",
        descricao: "Analisar o índice de pH e contaminação em reservatórios hídricos."
    },
    {
        ods: "15",
        icone: "📢",
        titulo: "Conscientização Ambiental",
        descricao: "Promover projetos escolares de preservação de habitats terrestres e aquáticos."
    }
];

function renderizarODS(lista) {
    const container = document.getElementById("container-ods");
    if (!container) return;

    container.innerHTML = ""; 

    lista.forEach(item => {
        const artigo = document.createElement("article");
        artigo.innerHTML = `
            <div class="icone">${item.icone}</div>
            <h3>${item.titulo}</h3>
            <p>${item.descricao}</p>
            <span class="badge">ODS ${item.ods}</span>
        `;
        container.appendChild(artigo);
    });
}

function filtrarODS(categoria) {
    // Atualiza classe ativa dos botões
    const botoes = document.querySelectorAll(".btn-filtro");
    botoes.forEach(btn => btn.classList.remove("active"));
    event.target.classList.add("active");

    if (categoria === "todos") {
        renderizarODS(acoesODS);
    } else {
        const filtrados = acoesODS.filter(item => item.ods === categoria);
        renderizarODS(filtrados);
    }
}

function mostrarJanela(id) {
    const janelas = document.querySelectorAll(".janela");
    const botoes = document.querySelectorAll(".nav-link");

    janelas.forEach(janela => janela.classList.remove("ativa"));
    botoes.forEach(botao => botao.classList.remove("active"));

    const janelaAlvo = document.getElementById(id);
    if (janelaAlvo) {
        janelaAlvo.classList.add("ativa");
        
        if (id === "janela2") {
            animarContadores();
        }
    }

    botoes.forEach(botao => {
        if (botao.getAttribute("onclick") === `mostrarJanela('${id}')`) {
            botao.classList.add("active");
        }
    });

    window.scrollTo({ top: 0, behavior: "smooth" });

    const nav = document.getElementById("nav");
    if (nav) nav.classList.remove("aberto");
}

function abrirMenu() {
    const nav = document.getElementById("nav");
    if (nav) nav.classList.toggle("aberto");
}

function animarContadores() {
    const contadores = document.querySelectorAll(".contador");
    contadores.forEach(contador => {
        const alvo = Number(contador.getAttribute("data-alvo"));
        let atual = 0;
        const incremento = alvo / 30;

        const timer = setInterval(() => {
            atual += incremento;
            if (atual >= alvo) {
                contador.textContent = alvo + "%";
                clearInterval(timer);
            } else {
                contador.textContent = Math.round(atual) + "%";
            }
        }, 30);
    });
}

function calcularPH() {
    const campo = document.getElementById("hplus");
    const resultado = document.getElementById("resultado");
    const texto = document.getElementById("textoPH");
    const ponteiro = document.getElementById("ponteiro-ph");

    if (!campo || !resultado || !texto) return;

    const valor = Number(campo.value);

    if (!valor || valor <= 0) {
        resultado.textContent = "—";
        texto.textContent = "Digite uma concentração de H⁺ válida (maior que zero).";
        if (ponteiro) ponteiro.style.left = "50%";
        return;
    }

    const ph = -Math.log10(valor);
    const phArredondado = Math.round(ph * 100) / 100;

    resultado.textContent = phArredondado.toFixed(2);

    if (ponteiro) {
        let percentual = (ph / 14) * 100;
        if (percentual < 0) percentual = 0;
        if (percentual > 100) percentual = 100;
        ponteiro.style.left = `${percentual}%`;
    }

    // Classificação
    if (ph < 7) {
        texto.textContent = "🔴 Solução Ácida (Impacto nocivo aos peixes se menor que 5.0).";
    } else if (Math.abs(ph - 7) < 0.2) {
        texto.textContent = "🟢 Solução Neutra (Ideal para a maior parte dos ecossistemas).";
    } else {
        texto.textContent = "🔵 Solução Básica/Alcalina.";
    }
}

function exemploPH(valor) {
    const campo = document.getElementById("hplus");
    if (campo) {
        campo.value = valor;
        calcularPH();
    }
}

function simularImpacto() {
    const painel = document.getElementById("painel-simulacao");
    const campoAgua = document.getElementById("sim-agua");
    const campoArvores = document.getElementById("sim-arvores");
    const campoEspecies = document.getElementById("sim-especies");

    const aguaSalva = Math.round(Math.random() * 50000 + 5000);
    const arvoresSalvas = Math.round(Math.random() * 120 + 10);
    const especiesBeneficiadas = Math.round(Math.random() * 45 + 5);

    campoAgua.textContent = aguaSalva.toLocaleString('pt-BR');
    campoArvores.textContent = arvoresSalvas;
    campoEspecies.textContent = especiesBeneficiadas;

    painel.style.display = "block";
}

function aceitarDesafio() {
    const mensagem = document.getElementById("mensagemDesafio");
    if (mensagem) {
        mensagem.textContent = "🎉 Parabéns! Você aceitou o desafio de cuidar da água e inspirar a comunidade! 💙";
    }
}

document.addEventListener("DOMContentLoaded", function() {
    renderizarODS(acoesODS);

    const campoHplus = document.getElementById("hplus");
    if (campoHplus) {
        campoHplus.addEventListener("keydown", function(event) {
            if (event.key === "Enter") calcularPH();
        });
    }
});