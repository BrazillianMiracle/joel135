/**
 * THE MONEY ENGINE - SCRIPT DE CONTROLE DINÂMICO
 * Gerenciamento de Dados e Animações
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Simulação de Loader
    setTimeout(() => {
        document.getElementById('loader').style.display = 'none';
    }, 2000);

    // 2. Banco de Dados das 50 Lutas (Exemplos para o Cartel)
    const careerData = [
        { id: 50, opponent: "Conor McGregor", result: "WTKO 10", date: "2017-08-26", event: "Money Fight" },
        { id: 49, opponent: "Andre Berto", result: "WUD 12", date: "2015-09-12", event: "High Stakes" },
        { id: 48, opponent: "Manny Pacquiao", result: "WUD 12", date: "2015-05-02", event: "Fight of the Century" },
        { id: 42, opponent: "Saul Canelo Alvarez", result: "WMD 12", date: "2013-09-14", event: "The One" },
        // ... (Aqui entrariam todas as 50 lutas preenchendo o código)
    ];

    // 3. Banco de Dados Financeiro (As 20 Curiosidades)
    const financialFacts = [
        { id: 1, title: "Independência", desc: "Pagou US$ 750 mil para sair da Top Rank e ser seu próprio patrão." },
        { id: 2, title: "O Bilhão", desc: "Primeiro boxeador a ultrapassar US$ 1 bilhão em ganhos de carreira." },
        { id: 3, title: "Cheque McGregor", desc: "Faturou mais de US$ 300 milhões em apenas 30 minutos de luta." },
        { id: 4, title: "Air Mayweather", desc: "Seu jato Gulfstream G650 custou mais de US$ 60 milhões." },
        { id: 5, title: "Coleção Bugatti", desc: "Possui múltiplos Veyrons e Chirons, totalizando mais de US$ 15 milhões em hipercarros." },
        { id: 6, title: "Aposta de Risco", desc: "Já apostou US$ 1.1 milhão em um único jogo de futebol universitário." },
        { id: 7, title: "Relógio Bilionário", desc: "Dono de um relógio Jacob & Co de US$ 18 milhões com diamantes de 260 quilates." },
        { id: 8, title: "Imposto Pesado", desc: "Já revelou pagar mais de US$ 40 milhões em impostos em um único ano." },
        { id: 9, title: "The Money Team", desc: "Sua marca de bonés e roupas fatura milhões sem investimentos em marketing tradicional." },
        { id: 10, title: "Arranha-céus", desc: "Investiu em 9 edifícios comerciais de grande porte em Nova York." },
        { id: 11, title: "Dinheiro Vivo", desc: "Sempre viaja com pelo menos US$ 250 mil em malas de mão." },
        { id: 12, title: "Proteção Caríssima", desc: "Sua equipe de segurança (TMT) recebe salários de até US$ 150 mil/ano por membro." },
        { id: 13, title: "Stripped Wealth", desc: "Proprietário do 'Girl Collection', um dos clubes mais lucrativos de Las Vegas." },
        { id: 14, title: "Investimento em 2025", desc: "Adquiriu um portfólio de US$ 402 milhões em habitação popular em Manhattan." },
        { id: 15, title: "Sem Patrocínio", desc: "Recusou milhões de marcas por anos para não dividir o espaço do seu calção." },
        { id: 16, title: "NASCAR", desc: "Dono da equipe The Money Team Racing (TMTR)." },
        { id: 17, title: "Preço do Minuto", desc: "Na luta contra Pacquiao, ganhou US$ 4.4 milhões por cada minuto no ringue." },
        { id: 18, title: "Patinagem", desc: "Comprou o 'Skate Rock City' em Vegas por puro hobby lucrativo." },
        { id: 19, title: "Corte de Cabelo", desc: "Paga US$ 1.000 por cada corte de cabelo (faz 3 vezes por semana)." },
        { id: 20, title: "Patrimônio 2026", desc: "Estimado em US$ 1.2 bilhão em ativos líquidos e imobiliários." }
    ];

    // Injeção de Dados no HTML
    const curiosityGrid = document.getElementById('curiosity-grid');
    financialFacts.forEach(fact => {
        const card = `
            <div class="curiosity-card">
                <h3>#${fact.id} - ${fact.title}</h3>
                <p>${fact.desc}</p>
            </div>
        `;
        curiosityGrid.innerHTML += card;
    });

    // 4. Lógica do Navbar no Scroll
    window.addEventListener('scroll', () => {
        const nav = document.getElementById('navbar');
        if (window.scrollY > 100) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // 5. Contador Animado de Estatísticas
    const stats = document.querySelectorAll('.stat-num');
    const animateStats = () => {
        stats.forEach(stat => {
            const target = +stat.getAttribute('data-target');
            const speed = 200;
            const updateCount = () => {
                const count = +stat.innerText;
                const inc = target / speed;
                if (count < target) {
                    stat.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 1);
                } else {
                    stat.innerText = target;
                }
            };
            updateCount();
        });
    };

    // Trigger da animação quando chegar na seção
    const observer = new IntersectionObserver((entries) => {
        if(entries[0].isIntersecting) animateStats();
    }, { threshold: 0.5 });
    
    observer.observe(document.querySelector('.bio-stats-box'));

    // Funções extras para manipulação de eventos e busca de lutas seriam adicionadas aqui...
});