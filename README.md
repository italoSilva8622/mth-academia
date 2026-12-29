# 🏋️‍♂️ MTH Academia — Landing Page Oficial

![Status](https://img.shields.io/badge/status-active-success)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

> **"Corpo em movimento, mente blindada."**  
> Landing page oficial da **MTH Academia**, referência em musculação, artes marciais, treinamento funcional e corrida nos bairros Parque Montenegro II e Prefeito José Walter, em Fortaleza/CE.

🔗 **Acesse o projeto online:** [italosilva8622.github.io/mth-academia](https://github.io)

---

## 📋 Sobre o Projeto

Desenvolvido do zero com foco em **performance, responsividade e conversão de alunos**, o projeto apresenta a identidade visual da MTH Academia (preto profundo `#0A0A0C` e vermelho `#DC2626`). A página reúne mais de 11 anos de história fundada por Regis Silva, estrutura em Bento Grid, equipe de profissionais, calculadora interativa de treinos e sistema de agendamento integrado ao WhatsApp.

---

## ✨ Funcionalidades e Diferenciais Técnicos

### 🎨 Interface & Experiência do Usuário (UI/UX)
- **Header Inteligente & Menu Mobile:** Barra de navegação fixa com efeito *glassmorphism*, barra de progresso vermelha indicando o avanço da leitura e gaveta lateral responsiva com *overlay*.
- **Animações sob Demanda (`IntersectionObserver`):** Revelação suave das seções durante a rolagem e contadores numéricos dinâmicos que calculam automaticamente os anos de história da academia a partir da data de fundação (`data-fundacao`).
- **Estrutura em Bento Grid:** Grade assimétrica e responsiva destacando os ambientes da academia (Musculação, Tatame & Ringue, Espaço Funcional, Cardio e Recepção).

### ⚙️ Interatividade com JavaScript Puro
- **Vitrine Interativa de Modalidades:**
  - Filtro por categorias (*Aulas de Luta*, *Aulas Coletivas* e *Extras*) e navegação em carrossel com pré-carregamento de imagens (*preload*) para evitar piscadas na troca.
  - **Popover de Horários:** Caixa flutuante dinâmica exibindo dias e horários específicos de cada modalidade.
  - **Navegação Sincronizada:** Clicar em uma modalidade no rodapé rola a página até a vitrine e seleciona automaticamente a aba e o slide correspondentes, enquanto o botão *"Agende sua aula"* pré-seleciona a modalidade no formulário de agendamento.
- **Calculadora Interativa de Treino Ideal:** Cruza o objetivo do usuário, nível de experiência e dias disponíveis por semana (`2x` a `7x`) para gerar uma divisão de treino recomendada e um link personalizado para o WhatsApp.
- **Agendador Inteligente de Aula Experimental:**
  - Calcula automaticamente as próximas datas válidas da semana de acordo com os dias em que cada modalidade acontece.
  - **Filtro de Horário em Tempo Real:** Caso o usuário selecione o dia atual (*"Hoje"*), o script verifica a hora do dispositivo e oculta turnos ou aulas que já encerraram.
- **Catálogo MTH Wear Interativo:** Seletor de tamanhos (`P`, `M`, `G`, `GG`) que atualiza dinamicamente a mensagem de consulta de estoque no WhatsApp.
- **FAQ em Acordeão & Social Marquee:** Perguntas frequentes expansíveis e carrossel infinito em duas direções com pausa no `:hover` exibindo fotos da comunidade.
- **Mapa Estilizado em Modo Escuro:** Integração com Google Maps tratada via filtros CSS com pino personalizado da marca e onda pulsante (`@keyframes`).

---

## 🛠️ Tecnologias Utilizadas

- **HTML5 Semântico:** Estruturação acessível e otimizada para SEO local.
- **CSS3 Moderno:** Variáveis (`:root`), CSS Grid, Flexbox, `backdrop-filter`, `clamp()` para tipografia fluida (*Barlow Condensed*, *Chakra Petch* e *Inter*) e animações `@keyframes`.
- **JavaScript (Vanilla ES6+):** Manipulação de DOM, `IntersectionObserver`, `requestAnimationFrame`, manipulação de objetos `Date` e codificação dinâmica de URLs para API do WhatsApp (`wa.me`).

---

## 📁 Estrutura de Pastas

```text
mth-academia/
├── index.html              # Estrutura semântica e seções da landing page
├── README.md               # Documentação do projeto
└── assets/
    ├── css/
    │   └── style.css       # Design system, responsividade, Bento Grid e animações
    ├── js/
    │   └── script.js       # Lógica da vitrine, calculadora, agendador e observers
    └── img/                # Logotipos, fotos da equipe, estrutura, modalidades e feed
        └── outfit/         # Fotos dos produtos exclusivos MTH Wear
```

---

## 🚀 Como Executar Localmente

1. Clone este repositório:
   ```bash
   git clone https://github.com
   ```
2. Acesse a pasta do projeto:
   ```bash
   cd mth-academia
   ```
3. Abra o arquivo `index.html` no navegador ou inicie com a extensão **Live Server** no VS Code.

---

## 📍 Informações da Academia

- **Endereço:** Rua N, nº 547, Montenegro — Prefeito José Walter, Fortaleza/CE · CEP 60751-500
- **Horários:** Seg a Sex (`05h00 às 22h00`) · Sábado (`07h00 às 14h00`) · Domingo (`08h00 às 12h00`)
- **Contato:** (85) 99690-3254

---

Desenvolvido por **Ítalo Silva** 🚀
    
