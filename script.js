const menuToggle = document.getElementById('menu-toggle');
const navWrapper = document.getElementById('nav-wrapper');
const navLinks = document.getElementById('.nav a, .btn-cv');

// Abrir / Cerrar menu al presionar la hamburgesa
menuToggle.addEventListener('click', () => {
    navWrapper.classList.toggle('active');

    const icon = menuToggle.querySelector('i');
    if (navWrapper.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Cerrar el menu al hacer clic en cualquier opcion
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = menuToggle.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});