// Seleciona a navbar
const navbar = document.querySelector('.navbar');

// Função para mudar a cor da navbar ao rolar
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('navbar-scrolled');
        navbar.classList.remove('navbar-transparent');
    } else {
        navbar.classList.add('navbar-transparent');
        navbar.classList.remove('navbar-scrolled');
    }
});


// Lógica do Slider de Atuação
const slider = document.getElementById('atuacaoSlider');
//const prevBtn = document.getElementById('prevAtuacao');
//const nextBtn = document.getElementById('nextAtuacao');

if (slider && prevBtn && nextBtn) {
    const scrollAmount = 300; // Quanto o slider pula por clique

    nextBtn.addEventListener('click', () => {
        slider.scrollLeft += scrollAmount;
    });

    prevBtn.addEventListener('click', () => {
        slider.scrollLeft -= scrollAmount;
    });
}