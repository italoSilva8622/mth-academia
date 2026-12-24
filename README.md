# 🏋️‍♂️ MTH Academia — Landing Page Oficial

![Status](https://img.shields.io/badge/status-active-success)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

> **Corpo em movimento, mente blindada.**  
> Landing page oficial da **MTH Academia**, referência em musculação, artes marciais e treinamento funcional nos bairros Parque Montenegro II e Prefeito José Walter, em Fortaleza/CE.

🔗 **Acesse o projeto online:** [italosilva8622.github.io/mth-academia](https://italosilva8622.github.io/mth-academia/)

---

## 📋 Sobre o Projeto

Desenvolvido com foco em **performance, conversão e identidade visual forte** (tons de preto profundo `#0A0A0C` e vermelho `#DC2626`), o site apresenta a história de mais de 11 anos da academia fundada por Regis Silva, sua equipe de profissionais, modalidades, planos e localização.

### ✨ Principais Funcionalidades

- **Header Inteligente & Barra de Progresso:** Menu fixo com efeito *glassmorphism* ao rolar a página e barra de progresso vermelha indicando o avanço da leitura.
- **Animações de Revelação (`IntersectionObserver`):** Entrada suave das seções durante a rolagem sem bibliotecas externas.
- **Contadores Dinâmicos:** Cálculo automático dos anos de história da academia a partir da data de fundação (`data-fundacao`) e animação numérica progressiva.
- **Vitrine Interativa de Modalidades:**
  - Filtro por categorias (*Aulas de Luta*, *Aulas Coletivas* e *Extras*).
  - Navegação tipo carrossel com pré-carregamento de imagens para transições sem piscar.
  - **Popover de Horários:** Caixa flutuante dinâmica exibindo dias e horários específicos de cada modalidade.
  - Links diretos no rodapé que rolam até a seção e abrem automaticamente a modalidade selecionada.
- **Catálogo MTH Wear (Outfit Oficial):** Exibição das peças exclusivas disponíveis na recepção da academia.
- **Feed Social em Carrossel Infinito (Marquee):** Duas fileiras animadas em direções opostas com pausa ao passar o mouse (`:hover`).
- **Mapa em Modo Escuro & Pino Personalizado:** Integração com Google Maps estilizado via filtros CSS com marcador customizado da marca e botão de rota direta.
- **Botão Flutuante de WhatsApp & Ano Dinâmico:** Contato rápido para agendamento de aula experimental e atualização automática do ano no rodapé.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5 Semântico:** Estruturação acessível e otimizada para SEO local.
- **CSS3 Moderno:**
  - Variáveis CSS (`:root`) para padronização de paleta e tipografia (*Barlow Condensed*, *Oswald* e *Inter*).
  - Layouts responsivos com **CSS Grid** e **Flexbox**.
  - Animações `@keyframes` (Marquee infinito e pulso no marcador do mapa).
- **JavaScript (Vanilla ES6+):** Manipulação de DOM, `IntersectionObserver`, `requestAnimationFrame` e gerenciamento de estado da vitrine de modalidades.

---

## 📁 Estrutura de Pastas

```text
italosilva8622-mth-academia/
├── index.html              # Estrutura principal da página
├── README.md               # Documentação do projeto
├── Anotações.txt           # Notas e rascunhos de desenvolvimento
└── assets/
    ├── css/
    │   └── style.css       # Estilização, variáveis, grid e animações
    ├── js/
    │   └── script.js       # Interatividade, vitrine, contadores e observers
    └── img/                # Logotipos, fotos da equipe, modalidades e feed
        └── outfit/         # Imagens da linha MTH Wear
```

---

## 🚀 Como Executar Localmente

1. Clone este repositório:
   ```bash
   git clone https://github.com
   ```
2. Acesse a pasta do projeto:
   ```bash
   cd MTH-Academia
   ```
3. Abra o arquivo `index.html` diretamente no navegador ou utilize a extensão **Live Server** no VS Code.

---

## 📍 Informações da Academia

- **Endereço:** Rua N, nº 547, Montenegro — Prefeito José Walter, Fortaleza/CE · CEP 60751-500
- **Horários:** Seg a Sex (05h às 22h) · Sábado (07h às 14h) · Domingo (08h às 12h)
- **Contato:** (85) 99690-3254

---

Desenvolvido por **Ítalo Silva** 🚀
