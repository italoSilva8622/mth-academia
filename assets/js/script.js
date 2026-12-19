/* Showcase da seção de modalidades e animações de botões de proximo e anterior */
const modalidadesData = {
    luta: [
        {
            title: "MUAY THAI",
            desc: "O Muay Thai é uma arte marcial completa que desenvolve força, resistência, disciplina e autoconfiança. Com treinos dinâmicos e intensos, você melhora o condicionamento físico, aprende técnicas de defesa e supera seus limites em um ambiente seguro e motivador.",
            note: "* aula experimental gratuita · consulte horários",
            img: "./assets/img/muay-thai.jpg",
            schedules: [
                { dia: "Seg, Qua e Sex", hora: "07h00 · 18h00 · 19h00" },

            ]
        },
        {
            title: "JIU-JITSU",
            desc: "Mais que defesa pessoal, o Jiu-Jitsu trabalha foco, respeito, estratégia e controle emocional. Contamos com tatame estruturado e turmas específicas tanto para adultos quanto para crianças, fortalecendo disciplina e confiança desde cedo.",
            note: "* turma adulto e juvenil · agende uma aula experimental",
            img: "./assets/img/jiu-jitsu(1).jpg",
            position: "bottom 25%",
            schedules: [
                { dia: "Seg a Sex", hora: "20h30" },
                { dia: "Ter e Qui", hora: "12h00" }
            ]
        },
        {
            title: "JIU-JITSU KIDS",
            desc: "Mais que defesa pessoal, o Jiu-Jitsu trabalha foco, respeito, estratégia e controle emocional. Contamos com tatame estruturado e turmas específicas tanto para adultos quanto para crianças, fortalecendo disciplina e confiança desde cedo.",
            note: "* turma infantil · agende uma aula experimental",
            img: "./assets/img/jiu-jitsu-kids.jpg",
            schedules: [
                { dia: "Ter e Qui", hora: "17h30" },
                { dia: "Qua e Sex", hora: "09h00" }
            ]
        }
    ],
    coletivas: [
        {
            title: "MUSCULAÇÃO",
            desc: "Equipamentos modernos e acompanhamento próximo de professores qualificados para hipertrofia, emagrecimento, fortalecimento muscular e qualidade de vida, com treinos adaptados ao seu objetivo e ritmo.",
            note: "* acompanhamento profissional em todos os horários",
            img: "./assets/img/musculacao.jpg",
            schedules: [
                { dia: "Seg a Sex", hora: "05h00 às 22h00" },
                { dia: "Sáb", hora: "07h00 às 14h00" },
                { dia: "Dom", hora: "08h00 às 12h00" }
            ]
        },
        {
            title: "TREINO FUNCIONAL",
            desc: "Aulas coletivas dinâmicas que combinam agilidade, força, coordenação e resistência cardiovascular. Ideal para quem busca queima calórica intensa e evolução constante em grupo.",
            note: "* energia coletiva · para iniciantes e avançados",
            img: "./assets/img/funcional.webp",
            schedules: [
                { dia: "Ter e Qui", hora: "19h00" }
            ]
        }
    ],
    extras: [
        {
            title: "ASSESSORIA DE CORRIDA",
            desc: "Treinamento planejado para quem quer dar os primeiros passos na corrida ou bater recordes nos 5 km e 11 km. Parte da nossa tradicional família MTH Running em Fortaleza.",
            note: "* treinos orientados e participação em provas de rua",
            img: "./assets/img/corrida.jpg",
            position: "center 20%",
            schedules: [
                { dia: "Qui e Sáb", hora: "05h30" }
            ]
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
const toggleScheduleBtn = document.getElementById("toggle-schedule");
const schedulePopover = document.getElementById("schedule-popover");
const closePopoverBtn = document.getElementById("close-popover");
const popoverTitle = document.getElementById("popover-title");
const popoverList = document.getElementById("popover-list");

function preencherPopover(item) {
    popoverTitle.textContent = `HORÁRIOS · ${item.title}`;
    popoverList.innerHTML = item.schedules
        .map(s => `<li><span>${s.dia}</span><strong>${s.hora}</strong></li>`)
        .join("");
}

function fecharPopover() {
    schedulePopover.classList.remove("open");
    toggleScheduleBtn.setAttribute("aria-expanded", "false");
}

toggleScheduleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const estaAberto = schedulePopover.classList.toggle("open");
    toggleScheduleBtn.setAttribute("aria-expanded", estaAberto);
});

closePopoverBtn.addEventListener("click", fecharPopover);

// Fecha o popover ao clicar fora dele
document.addEventListener("click", (e) => {
    if (!schedulePopover.contains(e.target) && e.target !== toggleScheduleBtn) {
        fecharPopover();
    }
});

Object.values(modalidadesData).flat().forEach((item) => {
    const imgPreload = new Image();
    imgPreload.src = item.img;
});

function atualizarVitrine() {
    const lista = modalidadesData[categoriaAtual];
    const item = lista[indiceAtual];

    fecharPopover();

    // 1. Faz o conteúdo atual sumir suavemente
    showcase.style.opacity = "0";
    showcase.style.transform = "translateY(6px)";

    setTimeout(() => {
        titleEl.textContent = item.title;
        descEl.textContent = item.desc;
        noteEl.textContent = item.note;
        imgEl.alt = `${item.title} na MTH Academia`;
        imgEl.style.objectPosition = item.position || "center";
        preencherPopover(item);

        // 2. Só revela a vitrine depois que a nova foto já estiver pronta
        const revelar = () => {
            showcase.style.opacity = "1";
            showcase.style.transform = "translateY(0)";
        };

        imgEl.onload = revelar;
        imgEl.src = item.img;

        // Se a imagem já estiver em cache, revela imediatamente
        if (imgEl.complete) {
            revelar();
        }
    }, 200);
}

preencherPopover(modalidadesData[categoriaAtual][0]);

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
