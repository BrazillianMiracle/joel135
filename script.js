/**
 * THE MONEY ENGINE v2.0 - SCRIPT DE CONTROLE DINÂMICO
 * Focado em Performance, Luxo e Interatividade
 */

document.addEventListener('DOMContentLoaded', () => {
    
    /* 1. SISTEMA DE LOADER & PRE-LOAD 
    ------------------------------------------------------- */
    const loader = document.getElementById('loader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => loader.style.display = 'none', 800);
        }, 1500);
    });

    /* 2. DATABASE: O CARTEL COMPLETO (EXEMPLOS)
    ------------------------------------------------------- */
    const careerData = [
        { id: 50, opponent: "Conor McGregor", result: "TKO", round: "10", year: "2017", location: "Las Vegas" },
        { id: 49, opponent: "Andre Berto", result: "UD", round: "12", year: "2015", location: "Las Vegas" },
        { id: 48, opponent: "Manny Pacquiao", result: "UD", round: "12", year: "2015", location: "Las Vegas" },
        { id: 47, opponent: "Marcos Maidana II", result: "UD", round: "12", year: "2014", location: "Las Vegas" },
        { id: 42, opponent: "Canelo Alvarez", result: "MD", round: "12", year: "2013", location: "Las Vegas" },
        { id: 38, opponent: "Ricky Hatton", result: "TKO", round: "10", year: "2007", location: "Las Vegas" },
        { id: 37, opponent: "Oscar De La Hoya", result: "SD", round: "12", year: "2007", location: "Las Vegas" },
        { id: 1, opponent: "Roberto Apodaca", result: "TKO", round: "2", year: "1996", location: "Las Vegas" }
    ];

    /* 3. DATABASE: CURIOSIDADES FINANCEIRAS (20 ITENS)
    ------------------------------------------------------- */
    const financialFacts = [
        { id: 1, title: "Independência", desc: "Pagou US$ 750 mil para rescindir com a Top Rank e fundar a Mayweather Promotions." },
        { id: 2, title: "O Bilhão", desc: "Primeiro boxeador da história a ultrapassar US$ 1 bilhão em ganhos de carreira." },
        { id: 3, title: "Cheque McGregor", desc: "Faturou mais de US$ 300 milhões em apenas 30 minutos de combate." },
        { id: 4, title: "Air Mayweather", desc: "Seu jato Gulfstream G650 'Air Mayweather' custou US$ 60 milhões." },
        { id: 5, title: "Coleção Bugatti", desc: "Possui múltiplos Veyrons e Chirons, totalizando mais de US$ 15 milhões." },
        { id: 6, title: "Aposta de Risco", desc: "Conhecido por tickets de apostas esportivas que superam US$ 1 milhão." },
        { id: 7, title: "Relógio Bilionário", desc: "Dono de um Jacob & Co de US$ 18 milhões com 260 quilates de diamantes." },
        { id: 8, title: "Imposto Pesado", desc: "Em 2017, pagou cerca de US$ 40 milhões em impostos ao IRS." },
        { id: 9, title: "The Money Team", desc: "Sua marca TMT fatura milhões anualmente apenas com bonés e vestuário." },
        { id: 10, title: "Real Estate NYC", desc: "Investidor majoritário em 9 arranha-céus comerciais em Nova York." },
        { id: 11, title: "Malas de Dinheiro", desc: "Frequentemente visto com malas contendo US$ 250 mil em espécie para 'emergências'." },
        { id: 12, title: "TMT Security", desc: "Sua equipe de segurança pessoal recebe salários de até US$ 150 mil por ano." },
        { id: 13, title: "Girl Collection", desc: "Proprietário de um dos clubes noturnos mais exclusivos e lucrativos de Las Vegas." },
        { id: 14, title: "Portfólio 2025", desc: "Adquiriu um portfólio imobiliário de US$ 402 milhões em habitação popular em Manhattan." },
        { id: 15, title: "Zero Patrocínio", desc: "Recusou patrocínios tradicionais para manter o controle total de sua imagem no calção." },
        { id: 16, title: "TMTR Racing", desc: "Proprietário da equipe The Money Team Racing na NASCAR." },
        { id: 17, title: "Pay-Per-View King", desc: "Gerou mais de 24 milhões de vendas de PPV ao longo da carreira." },
        { id: 18, title: "Hobby Lucrativo", desc: "Comprou o ringue de patinação Skate Rock City em Vegas por diversão e lucro." },
        { id: 19, title: "Cortes de 1K", desc: "Paga US$ 1.000 por corte de cabelo, mantendo o visual 3 vezes por semana." },
        { id: 20, title: "Patrimônio 2026", desc: "Estimado em US$ 1.2 bilhão, focado em ativos que geram renda passiva eterna." }
    ];

    /* 4. RENDERIZAÇÃO DINÂMICA (CARDS & TABELAS)
    ------------------------------------------------------- */
    const renderContent = () => {
        const curiosityGrid = document.getElementById('curiosity-grid');
        const fightTableBody = document.querySelector('.luxury-table tbody');

        // Injetar Curiosidades Financeiras
        if (curiosityGrid) {
            curiosityGrid.innerHTML = financialFacts.map(fact => `
                <div class="curiosity-card" data-aos="fade-up">
                    <div class="card-icon"><i class="fas fa-coins"></i></div>
                    <h3>#${fact.id} ${fact.title}</h3>
                    <p>${fact.desc}</p>
                </div>
            `).join('');
        }

        // Injetar Cartel de Lutas
        if (fightTableBody) {
            fightTableBody.innerHTML = careerData.map(fight => `
                <tr>
                    <td><strong>${fight.id}</strong></td>
                    <td>${fight.opponent}</td>
                    <td><span class="gold-text">${fight.result}</span></td>
                    <td>${fight.round}</td>
                    <td>${fight.year}</td>
                </tr>
            `).join('');
        }
    };

    /* 5. NAVEGAÇÃO & SCROLL EFFECTS
    ------------------------------------------------------- */
    const handleNavbar = () => {
        const nav = document.getElementById('navbar');
        const backToTop = document.getElementById('backToTop');
        
        window.addEventListener('scroll', () => {
            if (window.scrollY > 80) {
                nav.classList.add('scrolled');
                backToTop?.classList.add('show');
            } else {
                nav.classList.remove('scrolled');
                backToTop?.classList.remove('show');
            }
        });
    };

    /* 6. CONTADOR ANIMADO (ESTATÍSTICAS)
    ------------------------------------------------------- */
    const animateStats = () => {
        const stats = document.querySelectorAll('.num');
        stats.forEach(stat => {
            const target = +stat.getAttribute('data-target');
            const duration = 2000; // 2 segundos
            const increment = target / (duration / 16);
            
            let current = 0;
            const update = () => {
                current += increment;
                if (current < target) {
                    stat.innerText = Math.ceil(current);
                    requestAnimationFrame(update);
                } else {
                    stat.innerText = target;
                }
            };
            update();
        });
    };

    /* 7. FAQ ACCORDION LOGIC
    ------------------------------------------------------- */
    const initFaq = () => {
        const questions = document.querySelectorAll('.faq-question');
        questions.forEach(q => {
            q.addEventListener('click', () => {
                const answer = q.nextElementSibling;
                const isOpen = answer.style.display === 'block';
                
                // Fecha todos os outros
                document.querySelectorAll('.faq-answer').forEach(a => a.style.display = 'none');
                
                // Abre o atual
                answer.style.display = isOpen ? 'none' : 'block';
            });
        });
    };

    /* 8. INTERSECTION OBSERVER (TRIGGERS)
    ------------------------------------------------------- */
    const initObservers = () => {
        const statsSection = document.querySelector('.hero-stats-quick');
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                animateStats();
                observer.unobserve(entries[0].target);
            }
        }, { threshold: 0.5 });

        if (statsSection) observer.observe(statsSection);
    };

    /* INICIALIZAÇÃO GERAL
    ------------------------------------------------------- */
    renderContent();
    handleNavbar();
    initFaq();
    initObservers();

});

/* 9. FUNÇÃO DE FILTRO PARA O CARTEL (EXTRA)
------------------------------------------------------- */
function filterFights(query) {
    const rows = document.querySelectorAll('.luxury-table tbody tr');
    rows.forEach(row => {
        const opponent = row.cells[1].innerText.toLowerCase();
        row.style.display = opponent.includes(query.toLowerCase()) ? '' : 'none';
    });
}