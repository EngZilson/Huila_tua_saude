// ==========================================
// 1. EFEITO MÁQUINA DE ESCREVER NO CABEÇALHO
// ==========================================
document.addEventListener("DOMContentLoaded", function() {
    const elTitulo = document.getElementById("titulo-maquina");
    const elSubtitulo = document.getElementById("subtitulo-maquina");
    
    // Só executa se estivermos na página que tem estes elementos (index.html)
    if (elTitulo && elSubtitulo) {
        const textoTitulo = "Informação de confiança";
        const textoSubtitulo = "Saúde, nutrição e bem-estar na Huíla.";
        
        let i = 0;
        
        function digitarTitulo() {
            if (i < textoTitulo.length) {
                elTitulo.innerHTML += textoTitulo.charAt(i);
                i++;
                setTimeout(digitarTitulo, 70); 
            } else {
                // Quando o título termina, o cursor desaparece
                elTitulo.classList.add("fim-digitacao");
                
                // E o subtítulo aparece de uma vez (sem efeito máquina)
                elSubtitulo.innerText = textoSubtitulo;
            }
        }
        
        setTimeout(digitarTitulo, 500);
    }
});

// ==========================================
// 2. LÓGICA DO QUIZ (10 PERGUNTAS)
// ==========================================
const perguntas = [
    {
        texto: "A Mpox (varíola dos macacos) é transmitida apenas por macacos?",
        respostaCorreta: false, 
        explicacao: "Mito! A transmissão principal acontece de pessoa para pessoa, através do contato próximo com feridas ou secreções respiratórias."
    },
    {
        texto: "As mudanças de clima, como o calor intenso, podem agravar problemas cardiovasculares?",
        respostaCorreta: true, 
        explicacao: "Verdade! O calor extremo sobrecarrega o coração e pode agravar doenças cardíacas."
    },
    {
        texto: "A mandioca, quando consumida cozida, é uma excelente fonte de energia?",
        respostaCorreta: true,
        explicacao: "Verdade! A mandioca é rica em hidratos de carbono complexos, ideais para a energia diária."
    },
    {
        texto: "Beber água durante as refeições engorda?",
        respostaCorreta: false, 
        explicacao: "Mito! A água não tem calorias. Beber água durante as refeições até ajuda na digestão."
    },
    {
        texto: "A ansiedade excessiva pode causar sintomas físicos, como tensão muscular e palpitações?",
        respostaCorreta: true,
        explicacao: "Verdade! A ansiedade afeta tanto a mente quanto o corpo, causando tensão e alterações no ritmo cardíaco."
    },
    {
        texto: "A malária é transmitida pela picada de mosquitos fêmeas infetados?",
        respostaCorreta: true,
        explicacao: "Verdade! O mosquito Anopheles fêmea é o principal transmissor da malária."
    },
    {
        texto: "Lavar as mãos apenas uma vez por dia é suficiente para a higienização diária?",
        respostaCorreta: false,
        explicacao: "Mito! A lavagem das mãos deve ser frequente, especialmente antes das refeições e após usar o banheiro."
    },
    {
        texto: "As feridas da Mpox só aparecem nas mãos?",
        respostaCorreta: false,
        explicacao: "Mito! As bolhas podem surgir no rosto, mucosa oral e espalhar-se para o resto do corpo, incluindo as palmas das mãos."
    },
    {
        texto: "O feijão local é uma fonte acessível de proteína vegetal e ferro?",
        respostaCorreta: true,
        explicacao: "Verdade! O feijão ajuda no fortalecimento dos músculos e na prevenção da anemia."
    },
    {
        texto: "A higienização diária do corpo previne infeções e remove impurezas?",
        respostaCorreta: true,
        explicacao: "Verdade! Manter uma rotina de higiene é o primeiro passo para prevenir doenças e manter a pele saudável."
    }
];

let perguntaAtual = 0;
let pontuacao = 0;

const elementoPergunta = document.getElementById("pergunta-texto");
const elementoFeedback = document.getElementById("feedback");
const btnProximo = document.getElementById("btn-proximo");
const botoesOpcao = document.querySelectorAll("#opcoes button");
const barraProgresso = document.getElementById("progresso");
const contadorPerguntas = document.getElementById("contador-perguntas");

// Só executa a lógica do quiz se estivermos na página do quiz
if (elementoPergunta) {
    
    function carregarPergunta() {
        elementoFeedback.innerHTML = "";
        btnProximo.classList.add("d-none");
        botoesOpcao.forEach(btn => btn.disabled = false);

        let percentagem = (perguntaAtual / perguntas.length) * 100;
        barraProgresso.style.width = percentagem + "%";
        contadorPerguntas.innerText = `Pergunta ${perguntaAtual + 1} de ${perguntas.length}`;

        elementoPergunta.innerText = perguntas[perguntaAtual].texto;
    }

    window.verificarResposta = function(respostaUtilizador) {
        botoesOpcao.forEach(btn => btn.disabled = true);
        
        let respostaCorreta = perguntas[perguntaAtual].respostaCorreta;
        
        if (respostaUtilizador === respostaCorreta) {
            elementoFeedback.innerHTML = "✅ <span class='text-success'>Acertaste!</span><br><small class='text-muted'>" + perguntas[perguntaAtual].explicacao + "</small>";
            pontuacao++;
        } else {
            elementoFeedback.innerHTML = "❌ <span class='text-danger'>Erraste!</span><br><small class='text-muted'>" + perguntas[perguntaAtual].explicacao + "</small>";
        }

        btnProximo.classList.remove("d-none");
    }

    window.proximaPergunta = function() {
        perguntaAtual++;
        
        if (perguntaAtual < perguntas.length) {
            carregarPergunta();
        } else {
            barraProgresso.style.width = "100%";
            contadorPerguntas.innerText = "Concluído!";
            elementoPergunta.innerText = "Quiz Terminado!";
            elementoFeedback.innerHTML = "A tua pontuação foi: <strong>" + pontuacao + " de " + perguntas.length + "</strong>!<br><br><a href='index.html' class='btn btn-azul px-4'>Voltar ao Início</a>";
            
            document.getElementById("opcoes").classList.add("d-none");
            btnProximo.classList.add("d-none");
        }
    }

    carregarPergunta();
}