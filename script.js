// ==========================================
// 1. BANCO DE DADOS MOCK (GESTÃO DE DADOS)
// ==========================================
const PRODUTOS_DATA = [
    { id: 1, titulo: "EcoCloud", desc: "Servidores em nuvem alimentados 100% por energia solar." },
    { id: 2, titulo: "GreenCode Audit", desc: "Análise algorítmica para otimizar consumo de energia de softwares." },
    { id: 3, titulo: "BioHardware", desc: "Componentes modulares e biodegradáveis para estações de trabalho." }
];

const FAQ_DATA = [
    { pergunta: "Como as soluções reduzem o CO2?", resposta: "Otimizamos o processamento de dados e utilizamos infraestrutura de servidores parceiros que operam exclusivamente com créditos de energia renovável." },
    { pergunta: "Os produtos servem para empresas pequenas?", resposta: "Sim, nossa arquitetura de microsserviços atende desde startups até grandes corporações globais." }
];

// ==========================================
// 2. RENDERIZAÇÃO DINÂMICA
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    renderProdutos();
    renderFAQ();
    initCarousel();
    initAccordion();
    initAccessibility();
    initScrollReveal();
});

function renderProdutos() {
    const track = document.getElementById("carousel-list");
    if(!track) return;
    
    track.innerHTML = PRODUTOS_DATA.map((prod, index) => `
        <li class="carousel-item" role="group" aria-roledescription="slide" aria-label="${index + 1} de ${PRODUTOS_DATA.length}">
            <h3>${prod.titulo}</h3>
            <p>${prod.desc}</p>
        </li>
    `).join('');
}

function renderFAQ() {
    const container = document.getElementById("faq-accordion");
    if(!container) return;

    container.innerHTML = FAQ_DATA.map((item, index) => `
        <div class="accordion-item">
            <button class="accordion-header" aria-expanded="false" aria-controls="faq-ans-${index}">
                <span>${item.pergunta}</span>
                <span class="icon" aria-hidden="true">+</span>
            </button>
            <div id="faq-ans-${index}" class="accordion-content" role="region">
                <p style="padding: 1rem 0;">${item.resposta}</p>
            </div>
        </div>
    `).join('');
}

// ==========================================
// 3. COMPONENTES E ACESSIBILIDADE
// ==========================================

// Lógica do Carrossel
function initCarousel() {
    const track = document.getElementById("carousel-list");
    const nextBtn = document.getElementById("next-btn");
    const prevBtn = document.getElementById("prev-btn");
    if (!track || !nextBtn || !prevBtn) return;

    let index = 0;

    function updateCarousel() {
        const amountToMove = track.clientWidth * index;
        track.style.transform = `translateX(-${amountToMove}px)`;
    }

    nextBtn.addEventListener("click", () => {
        index = (index + 1) % PRODUTOS_DATA.length;
        updateCarousel();
    });

    prevBtn.addEventListener("click", () => {
        index = (index - 1 + PRODUTOS_DATA.length) % PRODUTOS_DATA.length;
        updateCarousel();
    });
    
    // Tratamento adaptativo para redimensionamento de tela
    window.addEventListener('resize', updateCarousel);
}

// Lógica do Accordion (Expandables)
function initAccordion() {
    const headers = document.querySelectorAll(".accordion-header");
    
    headers.forEach(header => {
        header.addEventListener("click", () => {
            const isExpanded = header.getAttribute("aria-expanded") === "true";
            const content = header.nextElementSibling;
            const icon = header.querySelector(".icon");

            // Fecha outros acordions (Opcional, boa prática de UX)
            document.querySelectorAll(".accordion-header").forEach(h => {
                h.setAttribute("aria-expanded", "false");
                h.nextElementSibling.style.maxHeight = null;
                h.querySelector(".icon").textContent = "+";
            });

            if (!isExpanded) {
                header.setAttribute("aria-expanded", "true");
                content.style.maxHeight = content.scrollHeight + "px";
                icon.textContent = "−";
            }
        });
    });
}

// Acessibilidade (Fontes e Alto Contraste)
function initAccessibility() {
    let currentSize = 100; // Porcentagem inicial
    const body = document.body;
    
    document.getElementById("btn-increase-font").addEventListener("click", () => {
        currentSize += 10;
        document.documentElement.style.fontSize = `${currentSize}%`;
    });

    document.getElementById("btn-decrease-font").addEventListener("click", () => {
        if(currentSize > 70) {
            currentSize -= 10;
            document.documentElement.style.fontSize = `${currentSize}%`;
        }
    });

    document.getElementById("btn-contrast").addEventListener("click", () => {
        body.classList.toggle("high-contrast");
    });
}

// ==========================================
// 4. CAMADA DE ANIMAÇÃO (SCROLL REVEAL)
// ==========================================
function initScrollReveal() {
    const reveals = document.querySelectorAll(".reveal");

    const revealOnScroll = () => {
        reveals.forEach(element => {
            const windowHeight = window.innerHeight;
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150; // Distância do gatilho

            if (elementTop < windowHeight - elementVisible) {
                element.classList.add("active");
            }
        });
    };

    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll(); // Executa uma vez no início caso o elemento já esteja na tela
}