/**
 * THE MONEY ENGINE v2.1 - SCRIPT DE CONTROLE DINÂMICO
 * Correção de travamento e otimização de performance
 */

document.addEventListener('DOMContentLoaded', () => {
    
    /* 1. SISTEMA DE LOADER (CORRIGIDO)
    ------------------------------------------------------- */
    const loader = document.getElementById('loader');
    
    // Função para remover o loader
    const removeLoader = () => {
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 800);
        }
    };

    // Força a remoção do loader após 3 segundos mesmo se algo falhar
    const fallbackLoader = setTimeout(removeLoader, 3000);

    window.addEventListener('load', () => {
        clearTimeout(fallbackLoader);
        removeLoader();
    });

    /* 2. DATABASE: O CARTEL COMPLETO
    ------------------------------------------------------- */
    const careerData = [
        { id: 50, opponent: "Conor McGregor", result: "TKO", round: "10", year: "2017" },
        { id: 49, opponent: "Andre Berto", result: "UD", round: "12", year: "2015" },
        { id: 48, opponent: "Manny Pacquiao", result: "UD", round: "12", year: "2015" },
        { id: 42, opponent: "Canelo Alvarez", result: "MD", round: "12", year: "2013" },
        { id: 1, opponent: "Roberto Apodaca", result: "TKO", round: "2", year: "1996" }
    ];

    /* 3. DATABASE: CURIOSIDADES FINANCEIRAS
    ------------------------------------------------------- */
    const financialFacts = [
        { id: 1, title: "Independência", desc: "Pagou US$ 750 mil para sair da Top Rank." },
        { id: 2, title: "O Bilhão", desc: "Primeiro boxeador a bater US$ 1 bilhão em ganhos." },
        { id: 3, title: "Cheque McGregor", desc: "Faturou US$ 300 milhões em 30 minutos." },
        { id: 7, title: "Relógio Bilionário", desc: "Dono de um Jacob & Co de US$ 18 milhões." },
        { id: 20, title: "Patrimônio 2026", desc: "Estimado em US$ 1.2 bilhão em ativos líquidos." }
    ];

    /* 4. RENDERIZAÇÃO DINÂMICA (COM CHECAGEM DE SEGURANÇA)
    ------------------------------------------------------- */
    const renderContent = () => {
        const curiosityGrid = document.getElementById('curiosity-grid');
        const fightTableBody = document.querySelector('.luxury-table tbody');

        if (curiosityGrid) {
            curiosityGrid.innerHTML = financialFacts.map(fact => `
                <div class="curiosity-card">
                    <div class="card-icon"><i class="fas fa-coins"></i></div>
                    <h3>#${fact.id} ${fact.title}</h3>
                    <p>${fact.desc}</p>
                </div>
            `).join('');
        }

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

    /* 5. NAVEGAÇÃO & SCROLL
    ------------------------------------------------------- */
    const handleNavbar = () => {
        const nav = document.getElementById('navbar');
        if (!nav) return;

        window.addEventListener('scroll', () => {
            window.scrollY > 80 ? nav.classList.add('scrolled') : nav.classList.remove('scrolled');
        });
    };

    /* 6. CONTADOR ANIMADO
    ------------------------------------------------------- */
    const animateStats = () => {
        const stats = document.querySelectorAll('.num');
        stats.forEach(stat => {
            const target = +stat.getAttribute('data-target');
            if (!target) return;
            
            let current = 0;
            const increment = target / 100;
            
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

    /* 7. FAQ ACCORDION (MELHORADO)
    ------------------------------------------------------- */
    const initFaq = () => {
        const questions = document.querySelectorAll('.faq-question');
        questions.forEach(q => {
            q.addEventListener('click', () => {
                const answer = q.nextElementSibling;
                if (answer) {
                    const isVisible = answer.style.display === 'block';
                    // Fecha todos
                    document.querySelectorAll('.faq-answer').forEach(a => a.style.display = 'none');
                    // Alterna o atual
                    answer.style.display = isVisible ? 'none' : 'block';
                }
            });
        });
    };

    /* 8. OBSERVER (CORRIGIDO PARA NÃO TRAVAR)
    ------------------------------------------------------- */
    const initObservers = () => {
        const statsSection = document.querySelector('.hero-stats-quick') || document.querySelector('.bio-stats-box');
        
        if (statsSection) {
            const observer = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting) {
                    animateStats();
                    observer.unobserve(entries[0].target);
                }
            }, { threshold: 0.2 });
            observer.observe(statsSection);
        } else {
            // Se não achar a seção, roda a animação após 2 segundos
            setTimeout(animateStats, 2000);
        }
    };

    /* EXECUÇÃO
    ------------------------------------------------------- */
    renderContent();
    handleNavbar();
    initFaq();
    initObservers();
});