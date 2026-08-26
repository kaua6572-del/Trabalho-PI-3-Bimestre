

function mostrarJanela(id) {

    const janelas = document.querySelectorAll(".janela");

    const botoes = document.querySelectorAll(".nav-link");


    janelas.forEach(function(janela) {

        janela.classList.remove("ativa");

    });


    botoes.forEach(function(botao) {

        botao.classList.remove("active");

    });


    document.getElementById(id).classList.add("ativa");


    botoes.forEach(function(botao) {

        if (
            botao.getAttribute("onclick") ===
            "mostrarJanela('" + id + "')"
        ) {

            botao.classList.add("active");

        }

    });


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });


    document.getElementById("nav").classList.remove("aberto");
}




function abrirMenu() {

    const nav = document.getElementById("nav");

    nav.classList.toggle("aberto");

}





function aceitarDesafio() {

    const mensagem =
        document.getElementById("mensagemDesafio");

    mensagem.textContent =
        "🎉 Parabéns! Você aceitou o desafio de cuidar da água! Cada atitude pode inspirar outras pessoas. 💙";

}





function calcularPH() {

    const campo =
        document.getElementById("hplus");

    const resultado =
        document.getElementById("resultado");

    const texto =
        document.getElementById("textoPH");


    const valor = Number(campo.value);


    

    if (!valor || valor <= 0) {

        resultado.textContent = "—";

        texto.textContent =
            "Digite uma concentração de H⁺ maior que zero.";

        return;

    }



    const ph = -Math.log10(valor);


    const phArredondado =
        Math.round(ph * 100) / 100;


    resultado.textContent =
        phArredondado.toFixed(2);



    if (ph < 7) {

        texto.textContent =
            "🔴 A solução é ácida.";

    }

    else if (ph > 7) {

        texto.textContent =
            "🔵 A solução é básica (alcalina).";

    }

    else {

        texto.textContent =
            "🟢 A solução é neutra.";

    }

}





function exemploPH(valor) {

    const campo =
        document.getElementById("hplus");


    campo.value = valor;


    calcularPH();

}




document
    .getElementById("hplus")
    .addEventListener("keydown", function(event) {

        if (event.key === "Enter") {

            calcularPH();

        }

    });