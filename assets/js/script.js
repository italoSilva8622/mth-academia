/* Showcase da seção de modalidades e animações de botões de proximo e anterior */
const modalidadesData = {
    luta: [
        {
            title: "MUAY THAI",
            desc: "O Muay Thai é uma arte marcial completa que desenvolve força, resistência, disciplina e autoconfiança. Com treinos dinâmicos e intensos, você melhora o condicionamento físico, aprende técnicas de defesa e supera seus limites em um ambiente seguro e motivador.",
            note: "* aula experimental gratuita · consulte horários",
            img: "./assets/img/muay-thai.jpg"
        },
        {
            title: "JIU-JITSU",
            desc: "Mais que defesa pessoal, o Jiu-Jitsu trabalha foco, respeito, estratégia e controle emocional. Contamos com tatame estruturado e turmas específicas tanto para adultos quanto para crianças, fortalecendo disciplina e confiança desde cedo.",
            note: "* turma adulto · agende uma aula experimental",
            img: "./assets/img/jiu-jitsu.jpg"
        },
        {
            title: "JIU-JITSU KIDS",
            desc: "Mais que defesa pessoal, o Jiu-Jitsu trabalha foco, respeito, estratégia e controle emocional. Contamos com tatame estruturado e turmas específicas tanto para adultos quanto para crianças, fortalecendo disciplina e confiança desde cedo.",
            note: "* turma infantil · agende uma aula experimental",
            img: "./assets/img/jiu-jitsu-kids.jpg"
        }
    ],
    coletivas: [
        {
            title: "MUSCULAÇÃO",
            desc: "Equipamentos modernos e acompanhamento próximo de professores qualificados para hipertrofia, emagrecimento, fortalecimento muscular e qualidade de vida, com treinos adaptados ao seu objetivo e ritmo.",
            note: "* acompanhamento profissional em todos os horários",
            img: "./assets/img/musculacao.jpg"
        },
        {
            title: "TREINO FUNCIONAL",
            desc: "Aulas coletivas dinâmicas que combinam agilidade, força, coordenação e resistência cardiovascular. Ideal para quem busca queima calórica intensa e evolução constante em grupo.",
            note: "* energia coletiva · para iniciantes e avançados",
            img: "./assets/img/funcional.webp"
        }
    ],
    extras: [
        {
            title: "ASSESSORIA DE CORRIDA",
            desc: "Treinamento planejado para quem quer dar os primeiros passos na corrida ou bater recordes nos 5 km e 11 km. Parte da nossa tradicional família MTH Running em Fortaleza.",
            note: "* treinos orientados e participação em provas de rua",
            img: "./assets/img/corrida.jpg",
            position: "center 20%"
        }
    ]
};

let categoriaAtual = "luta";
let indiceAtual = 0;

const tabBtns = document.querySelectorAll(".tab-btn");
const showcase = document.querySelector(".modality-showcase");
const imgEl = document.getElementById("modality-img");
const titleEl = document.getElementById("modality-title");
const descEl = document.getElementById("modality-desc");
const noteEl = document.getElementById("modality-note");
const prevBtn = document.getElementById("prev-modality");
const nextBtn = document.getElementById("next-modality");

function atualizarVitrine() {
    const lista = modalidadesData[categoriaAtual];
    const item = lista[indiceAtual];

    showcase.style.opacity = "0";
    setTimeout(() => {
        imgEl.src = item.img;
        imgEl.alt = `${item.title} na MTH Academia`;
        imgEl.style.objectPosition = item.position || "center"; // Se não tiver position definida, usa "center"
        titleEl.textContent = item.title;
        descEl.textContent = item.desc;
        noteEl.textContent = item.note;
        showcase.style.opacity = "1";
    }, 150);
}

tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        tabBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        categoriaAtual = btn.dataset.category;
        indiceAtual = 0;
        atualizarVitrine();
    });
});

prevBtn.addEventListener("click", () => {
    const lista = modalidadesData[categoriaAtual];
    indiceAtual = (indiceAtual - 1 + lista.length) % lista.length;
    atualizarVitrine();
});

nextBtn.addEventListener("click", () => {
    const lista = modalidadesData[categoriaAtual];
    indiceAtual = (indiceAtual + 1) % lista.length;
    atualizarVitrine();
});
