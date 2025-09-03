/*=============== SHOW MENU ===============*/
document.addEventListener('DOMContentLoaded', () => {
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    const navClose = document.getElementById('nav-close');
    const navLinks = document.querySelectorAll('.nav_link');
    const scrollTopButton = document.getElementById('scroll-top');

    // Menu show
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu');
    });

    // Menu hidden
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });

    // Hide menu when a nav link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
        });
    });
});

/*=============== BLUR HEADER ===============*/

const blurHeader = () => {
    const header = document.getElementById('header');

    // Correct scrollY usage and condition
    if (window.scrollY > 50) {
        header.classList.add('blur-header');
    } else {
        header.classList.remove('blur-header');
    }
}

window.addEventListener('scroll', blurHeader);

/*=============== IDENTIDADE ACORDEÃO ===============*/

const acordeaoItems = document.querySelectorAll('.identidade_acordeao-item');

acordeaoItems.forEach((item) => {
    const acordeaoHeader = item.querySelector('.identidade_header');

    acordeaoHeader.addEventListener('click', () => {
        toggleItem(item);
    });
});

const toggleItem = (item) => {
    const acordeaoContent = item.querySelector('.identidade_acordeao-content');

    // Verificar se o item já está aberto
    const isOpen = item.classList.contains('acorderap-open');

    // Fechar todos os itens antes de abrir o novo
    acordeaoItems.forEach((otherItem) => {
        if (otherItem !== item) {
            otherItem.classList.remove('acorderap-open');
            otherItem.querySelector('.identidade_acordeao-content').style.height = '0px';
        }
    });

    if (isOpen) {
        // Fechar o item
        item.classList.remove('acorderap-open');
        acordeaoContent.style.height = '0px';
    } else {
        // Abrir o item
        item.classList.add('acorderap-open');
        acordeaoContent.style.height = acordeaoContent.scrollHeight + 'px';
    }
};

/*===== SCROLL REVEAL ANIMATION =====*/

document.addEventListener('DOMContentLoaded', function () {
    const sr = ScrollReveal({
        distance: '60px',
        duration: 2000,
        delay: 200,
        reset: true  // Ativar se eu quiser que os elementos revelem novamente ao rolar
    });

    sr.reveal('.home_titulo, .home_subtitulo', {
        origin: 'top',
        
    });

    sr.reveal('.home_frederico, .chip, .btn, .social, .educacao_data, .servicos_img, input, textarea, .contato_info', {
        origin: 'bottom',
        interval: 200
    })

    sr.reveal('.sobre_texto, .leticia_img', {
        origin: 'right',
        interval: 200
    })

    sr.reveal('.sobre_img, .leticia_texto', {
        origin: 'left',
        interval: 200
    })

    sr.reveal('.', {
        origin: 'right',
        delay: 400
    });

    sr.reveal('.', {
        origin: 'left',
        delay: 400
    });

    sr.reveal('.', {
        interval: 200
    });

    sr.reveal('', {
        interval: 200
    });


});

/*===== ANIMATION ICON =====*/

const home = document.getElementById('Home');

function spawnConfetti() {
    const span = document.createElement('span');
    span.style.position = 'absolute';
    span.style.left = Math.random() * 100 + 'vw';
    span.style.bottom = '-10px';
    span.style.fontSize = (12 + Math.random() * 10) + 'px';
    span.style.opacity = 0.6 + Math.random() * 0.4;

    // Escolhe conteúdo e cor
    if (Math.random() > 0.5) {
        span.textContent = '🦆';
        span.style.color = '#FFB6C1'; // rosa
    } else {
        span.textContent = '🐰';
        span.style.color = '#FF0000'; // vermelho
    }

    span.style.transition = 'transform 6s linear, opacity 6s linear';
    span.style.transform = 'translateY(0)';

    home.appendChild(span);

    requestAnimationFrame(() => {
        span.style.transform = 'translateY(-120vh)';
        span.style.opacity = 0;
    });

    setTimeout(() => span.remove(), 6500);
}

setInterval(spawnConfetti, 1200);

/*===== MIXITUP FILTRO ===== */

document.addEventListener('DOMContentLoaded', function () {
    /*===== MIXITUP FILTRO =====*/
    let mixerLetysitter = mixitup('.servicos_container', {
        selectors: { target: '.servicos_card' },
        animation: {
            duration: 400,
            animateResizeContainer: true // container ajusta no mobile
        }
    });

    /*===== Ativar Botão =====*/
    const linkWork = document.querySelectorAll('.servicos_item');

    function activeServicos() {
        linkWork.forEach(L => L.classList.remove('active_servicos'));
        this.classList.add('active_servicos');
    }

    linkWork.forEach(L => L.addEventListener('click', activeServicos));
});
