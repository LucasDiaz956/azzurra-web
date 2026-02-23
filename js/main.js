// Efeito de "Fade Out" ao clicar em links internos
document.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', e => {
        // Verifica se o link é para uma página interna (.html)
        if (link.href.includes(window.location.origin) && link.href.endsWith('.html')) {
            e.preventDefault();
            document.body.style.opacity = '0'; // Faz o fade out
            document.body.style.transition = 'opacity 0.5s';
            
            setTimeout(() => {
                window.location.href = link.href;
            }, 500);
        }
    });
});