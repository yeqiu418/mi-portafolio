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

/* =====================================================
    ANIMACION DE ESCRITURA (Typed.js)
=======================================================*/
document.addEventListener('DOMContentLoaded', function() {
    // Verificamos que el elemento exita para evitar errores
    if (document.getElementById('typed-text')) {

        // Configuracion de la animacion
        const options = {
            String: [
                'Yamil Aramayo', // Escribe tu nombre aqui
                'Desarrollador Web', // Puedes agregar mas frases
                'Freelancer'
            ],
            typeSpeed: 60, // Velocidad al escribir (en milisegundo por letra)
            backSpeed: 40, // Velocidad al borrar (si hay mas de una frase)
            backDelay: 2000, // Tiempo de esperar antes de borrar y pasar a la siguiente frase
            startDelay: 500, // Tiempo de espera antes de empezar la animacion
            loop: true, // Quieres que se repita infinitamente? (true/false)
            showCursor: true, // Muestra el cursor parpadenate
            cursorChar:'|' // Caracter que se usa como cursor
        };

        // Inicializamos la animacion en el elemento con ID 'typed-text'
        new Typed('#typed-text', options);
    }
});