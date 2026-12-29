//Animação tipo progresso ao rola a página
const scrollProgress = document.getElementById('scroll-progress');

window.addEventListener('scroll', () => {
    // Sua animação atual do header
    if (window.scrollY > 50) {
        header.classList.add('rolando');
    } else {
        header.classList.remove('rolando');
    }

    // Cálculo da porcentagem de rolagem da página
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (scrollProgress) {
        scrollProgress.style.width = `${scrollPercent}%`;
    }
});


//Animação do header ao rolar a página
const header = document.querySelector('header')
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('rolando')
    } else {
        header.classList.remove('rolando')
    }
})


//Animação das sections ao rolar a página
const observerSection = new IntersectionObserver((entry) => {
    entry.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active')

            observerSection.unobserve(entry.target)
        }
    })
}, {
    threshold: 0.02,
    rootMargin: '0px 0px -20px 0px'
})

document.querySelectorAll('.reveal').forEach((section) => {
    observerSection.observe(section)
})


//Animação dos números da section statistic 
const sectionNumber = document.getElementById('section-number')
const accountants = document.querySelectorAll('.number')
let animate = false

function calculateYears(dateString) {
    const today = new Date()
    const [year, month, day] = dateString.split('-').map(Number)

    let years = today.getFullYear() - year
    const currentMonth = today.getMonth() + 1
    const currentDay = today.getDate()

    if (currentMonth < month || (currentMonth === month && currentDay < day)) {
        years--
    }

    return years

}

function animateNumbers() {
    accountants.forEach(counter => {
        const start = + (counter.getAttribute('data-inicio') || 0)
        const foundingDate = counter.getAttribute('data-fundacao')
        const target = foundingDate ? calculateYears(foundingDate) : +counter.getAttribute('data-target')
        const suffix = counter.getAttribute('data-sufixo') || ''
        const duration = 2000
        const increment = (target - start) / (duration / 16)

        let actual = start

        const update = () => {
            actual += increment

            if (actual < target) {
                counter.innerText = Math.ceil(actual) + suffix
                requestAnimationFrame(update)
            } else {
                counter.innerText = target + suffix
            }
        }

        update()
    })
}

if (sectionNumber) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animate) {
                animateNumbers()
                animate = true
                observer.unobserve(entry.target)
            }
        })
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -30px 0px'
    })

    observer.observe(sectionNumber)
}


/* Showcase da seção de modalidades e animações de botões de proximo e anterior */
const modalidadesData = {
    luta: [
        {
            title: "MUAY THAI",
            desc: "O Muay Thai na MTH Academia é uma prática que oferece aos alunos a oprtunidade de desenvolver força, resistência e agilidade, enquanto aprendem uma arte marcial de impacto e rica em tradição. Conhecida como 'a arte das oito armas' devido ao uso combinado de punhos, cotovelos, joelhos e canelas, o Muay Thai é uma modalidade que traz benefícios físicos e mentais para todos os praticantes.",
            note: "* aula experimental gratuita · consulte horários",
            img: "./assets/img/muay-thai.jpg",
            schedules: [
                { dia: "Seg, Qua e Sex", hora: "07h00 · 18h00 · 19h00" },

            ]
        },
        {
            title: "JIU-JITSU",
            desc: "O Jiu-Jitsu na MTH Academia é uma prática que combina disciplina, técnica e condicionamento físico em um ambiente acolhedor e desafiador. As aulas são direcionadas a praticantes de todos os níveis, desde iniciantes que desejam conhecer a arte suave até lutadores experientes que buscam aprimorar suas habilidades.",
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
            desc: "O Jiu-Jitsu Kids na MTH Academia é uma prática que combina disciplina, respeito e desenvolvimento motor em um ambiente seguro, lúdico e acolhedor. As aulas são direcionadas a crianças e jovens que desejam aprender os fundamentos da arte suave, promovendo autoconfiança, coordenação e socialização enquanto se divertem e criam hábitos saudáveis desde cedo.",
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
            desc: "A musculação na MTH Academia é uma atividade voltada para quem busca melhorar a saúde, alcançar condicionamento físico, aumentar a força ou definir o corpo de forma segura e eficiente. Com um ambiente bem equipado e profissional capacitados, a academia oferece programas de treino personalizados que se adaptam às necessidades, o objetivo e nível de cada aluno, seja ele inicinte ou experiente.",
            note: "* acompanhamento profissional em todos os horários · agende uma aula experimental",
            img: "./assets/img/musculacao.jpg",
            schedules: [
                { dia: "Seg a Sex", hora: "05h00 às 22h00" },
                { dia: "Sáb", hora: "07h00 às 14h00" },
                { dia: "Dom", hora: "08h00 às 12h00" }
            ]
        },
        {
            title: "TREINO FUNCIONAL",
            desc: "O Treino Funcional na MTH Academia é uma prática dinâmica que combina força, agilidade e resistência em um ambiente motivador e desafiador. As aulas são direcionadas a praticantes de todos os níveis, utilizando movimentos naturais do dia a dia para melhorar o condicionamento físico, a mobilidade e o gasto calórico, seja para quem está começando agora ou para quem busca complementar outras modalidades.",
            note: "* energia coletiva · para iniciantes e avançados · agende uma aula experimental",
            img: "./assets/img/funcional.webp",
            schedules: [
                { dia: "Ter e Qui", hora: "19h00" }
            ]
        }
    ],
    extras: [
        {
            title: "ASSESSORIA DE CORRIDA",
            desc: "A assessoria de corrida da MTH Academia é focada em oferecer suporte e orientação para atletas de todos os níveis, desde iniciantes até corredores experientes que buscam melhorar seu desempenho. Com uma equipe de profissionais qualificados, os treinos são planejados de forma personalizada, levando em conta o objetivo e as condições físicas de cada aluno.",
            note: "* treinos orientados e participação em provas de rua · agende uma aula experimental",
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
    if (!schedulePopover.contains(e.target) && !toggleScheduleBtn.contains(e.target)) {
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


// Calculadora Interativa de Objetivo
const goalBtns = document.querySelectorAll("#goal-options .calc-option-btn");
const levelBtns = document.querySelectorAll("#level-options .calc-option-btn");
const daysSlider = document.getElementById("days-slider");
const daysDisplay = document.getElementById("days-display");

const resultTitle = document.getElementById("result-title");
const resultDesc = document.getElementById("result-desc");
const resultSplit = document.getElementById("result-split");
const resultFocus = document.getElementById("result-focus");
const resultWaBtn = document.getElementById("result-wa-btn");

let selectedGoal = "emagrecimento";
let selectedLevel = "iniciante";
let selectedDays = 4;

const recomendacoesMTH = {
    emagrecimento: {
        title: "MUSCULAÇÃO + MUAY THAI",
        desc: "A combinação perfeita para acelerar o gasto calórico, definir a musculatura e ganhar condicionamento físico rápido sem cair na rotina.",
        focus: "Queima Calórica & Tônus",
        labelWa: "Emagrecimento & Definição"
    },
    hipertrofia: {
        title: "MUSCULAÇÃO FOCADA",
        desc: "Treinamento estruturado com progressão de carga e acompanhamento próximo dos nossos professores para ganho sólido de força e massa muscular.",
        focus: "Força & Hipertrofia",
        labelWa: "Hipertrofia"
    },
    lutas: {
        title: "MUAY THAI & JIU-JITSU",
        desc: "Desenvolva reflexo, defesa pessoal, autoconfiança e disciplina no tatame com turmas dinâmicas para todos os níveis.",
        focus: "Técnica, Foco & Defesa",
        labelWa: "Artes Marciais (Muay Thai / Jiu-Jitsu)"
    },
    condicionamento: {
        title: "FUNCIONAL + CORRIDA",
        desc: "Treinos dinâmicos aliados à Assessoria MTH Running para melhorar seu fôlego, agilidade e desempenho nos 5km e 11km.",
        focus: "Fôlego & Resistência",
        labelWa: "Condicionamento & Corrida"
    }
};

function atualizarCalculadora() {
    const rec = recomendacoesMTH[selectedGoal];
    daysDisplay.textContent = `${selectedDays}x por semana`;

    let divisao = "";
    if (selectedGoal === "emagrecimento") {
        const diasLuta = selectedDays >= 4 ? 2 : 1;
        divisao = `${selectedDays - diasLuta}x Musculação · ${diasLuta}x Luta/Funcional`;
    } else if (selectedGoal === "hipertrofia") {
        divisao = selectedDays >= 5 ? "Divisão ABCDE (5x a 7x)" : `Treino Full Body / AB (${selectedDays}x)`;
    } else if (selectedGoal === "lutas") {
        divisao = `${selectedDays}x Tatame + Mobilidade`;
    } else {
        divisao = `${Math.ceil(selectedDays / 2)}x Funcional · ${Math.floor(selectedDays / 2)}x Corrida`;
    }

    if (selectedLevel === "iniciante") {
        divisao += " (Adaptação)";
    }

    resultTitle.textContent = rec.title;
    resultDesc.textContent = rec.desc;
    resultSplit.textContent = divisao;
    resultFocus.textContent = rec.focus;

    const msg = `Olá! Fiz o teste no site da MTH Academia. Meu objetivo é ${rec.labelWa} (nível ${selectedLevel}, ${selectedDays}x na semana) e quero agendar minha aula experimental gratuita!`;
    resultWaBtn.href = `https://wa.me/5585996903254?text=${encodeURIComponent(msg)}`;
}

goalBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        goalBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        selectedGoal = btn.dataset.value;
        atualizarCalculadora();
    });
});

levelBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        levelBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        selectedLevel = btn.dataset.value;
        atualizarCalculadora();
    });
});

if (daysSlider) {
    daysSlider.addEventListener("input", (e) => {
        selectedDays = Number(e.target.value);
        atualizarCalculadora();
    });
}

atualizarCalculadora();


// Acordeão da seção FAQ (Perguntas Frequentes)
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
    const questionBtn = item.querySelector(".faq-question");

    questionBtn.addEventListener("click", () => {
        const isOpen = item.classList.contains("active");

        // Fecha todas as outras perguntas
        faqItems.forEach((el) => {
            el.classList.remove("active");
            el.querySelector(".faq-question").setAttribute("aria-expanded", "false");
        });

        // Se a clicada estava fechada, abre ela
        if (!isOpen) {
            item.classList.add("active");
            questionBtn.setAttribute("aria-expanded", "true");
        }
    });
});


// Seleção de tamanho interativa na seção Outfit
document.querySelectorAll(".outfit-card").forEach((card) => {
    const selector = card.querySelector(".outfit-sizes-selector");
    const btnWhatsApp = card.querySelector(".outfit-btn");
    if (!selector || !btnWhatsApp) return;

    const peca = selector.dataset.piece;
    const pills = selector.querySelectorAll(".size-pill");

    const atualizarLinkOutfit = (tamanho) => {
        const msg = `Olá! Vim pelo site da MTH Academia e gostaria de saber se tem a peça *${peca}* no tamanho *${tamanho}* disponível na recepção da MTH Academia.`;
        btnWhatsApp.href = `https://wa.me/5585996903254?text=${encodeURIComponent(msg)}`;
    };

    pills.forEach((pill) => {
        pill.addEventListener("click", () => {
            pills.forEach(p => p.classList.remove("active"));
            pill.classList.add("active");
            atualizarLinkOutfit(pill.textContent.trim());
        });
    });

    // Inicializa com o tamanho ativo padrão (M)
    const ativoInicial = selector.querySelector(".size-pill.active");
    if (ativoInicial) {
        atualizarLinkOutfit(ativoInicial.textContent.trim());
    }
});


// Horários reais por modalidade para preencher o <select> do formulário
const horariosPorModalidade = {
    "Musculação": [
        "Seg a Sex · Manhã (05h00 às 12h00)",
        "Seg a Sex · Tarde (12h00 às 18h00)",
        "Seg a Sex · Noite (18h00 às 22h00)",
        "Sábado (07h00 às 14h00)",
        "Domingo (08h00 às 12h00)"
    ],
    "Muay Thai": [
        "Seg, Qua e Sex · 07h00",
        "Seg, Qua e Sex · 18h00",
        "Seg, Qua e Sex · 19h00"
    ],
    "Jiu-Jitsu Adulto": [
        "Seg a Sex · 20h30",
        "Ter e Qui · 12h00"
    ],
    "Jiu-Jitsu Kids": [
        "Ter e Qui · 17h30",
        "Qua e Sex · 09h00"
    ],
    "Treino Funcional": [
        "Ter e Qui · 19h00"
    ],
    "Assessoria de Corrida": [
        "Qui e Sáb · 05h30"
    ]
};

const modalityCtaBtn = document.getElementById("modality-cta");
const trialModalitySelect = document.getElementById("trial-modality");
const trialShiftSelect = document.getElementById("trial-shift");
const trialNameInput = document.getElementById("trial-name");
const trialForm = document.getElementById("trial-form");

// Função que atualiza as opções de horário conforme a modalidade selecionada
function atualizarHorariosFormulario(modalidadeSelecionada) {
    if (!trialShiftSelect) return;

    const listaHorarios = horariosPorModalidade[modalidadeSelecionada] || ["Consultar horário na recepção"];
    trialShiftSelect.innerHTML = listaHorarios
        .map(horario => `<option value="${horario}">${horario}</option>`)
        .join("");
}

// Atualiza os horários sempre que o usuário trocar a modalidade manualmente no <select>
if (trialModalitySelect) {
    trialModalitySelect.addEventListener("change", (e) => {
        atualizarHorariosFormulario(e.target.value);
    });

    // Inicializa com os horários da primeira opção ao carregar a página
    atualizarHorariosFormulario(trialModalitySelect.value);
}

// Preenche modalidade e horários ao clicar em "AGENDE SUA AULA" na seção de Modalidades
const mapaModalidadesSelect = {
    "MUAY THAI": "Muay Thai",
    "JIU-JITSU": "Jiu-Jitsu Adulto",
    "JIU-JITSU KIDS": "Jiu-Jitsu Kids",
    "MUSCULAÇÃO": "Musculação",
    "TREINO FUNCIONAL": "Treino Funcional",
    "ASSESSORIA DE CORRIDA": "Assessoria de Corrida"
};

if (modalityCtaBtn && trialModalitySelect) {
    modalityCtaBtn.addEventListener("click", () => {
        const modalidadeAtual = modalidadesData[categoriaAtual][indiceAtual].title;
        const valorSelect = mapaModalidadesSelect[modalidadeAtual];

        if (valorSelect) {
            trialModalitySelect.value = valorSelect;
            atualizarHorariosFormulario(valorSelect);
        }

        setTimeout(() => {
            if (trialNameInput) {
                trialNameInput.focus();
            }
        }, 600);
    });
}

// Envio do formulário para o WhatsApp da MTH Academia com modalidade e horário exato
if (trialForm) {
    trialForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const nome = trialNameInput.value.trim();
        const modalidade = trialModalitySelect.value;
        const horario = trialShiftSelect.value;

        const mensagem = `Olá! Meu nome é *${nome}*. Vim pelo site da MTH Academia e gostaria de agendar minha *1ª aula experimental gratuita* de *${modalidade}* no horário: *${horario}*.`;
        const urlWhatsApp = `https://wa.me/5585996903254?text=${encodeURIComponent(mensagem)}`;

        window.open(urlWhatsApp, "_blank", "noopener,noreferrer");
    });
}


// Abre a categoria e modalidade exata ao clicar nos links do Footer
document.querySelectorAll(".footer-modality-link").forEach((link) => {
    link.addEventListener("click", () => {
        const cat = link.dataset.cat;
        const idx = Number(link.dataset.idx);

        // Atualiza o botão da aba (pill) ativo
        tabBtns.forEach((b) => {
            b.classList.toggle("active", b.dataset.category === cat);
        });

        // Define a categoria e o índice exato e atualiza a vitrine
        categoriaAtual = cat;
        indiceAtual = idx;
        atualizarVitrine();
    });
});


//Atualização automática do ano do copywriter
document.getElementById('ano-atual').textContent = new Date().getFullYear();