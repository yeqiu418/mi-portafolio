const menuToggle = document.getElementById('menu-toggle');
const navWrapper = document.getElementById('nav-wrapper');
const navLinks = document.querySelectorAll('.nav a, .btn-cv');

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
        if (navWrapper) {
            navWrapper.classList.remove('active');
        }

        const icon = menuToggle ? menuToggle.querySelector('i') : null;
        if (icon) {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
});

/* =====================================================
    EFECTO MAQUINA DE ESCRIBIR EN VANILLA JS
=======================================================*/
document.addEventListener('DOMContentLoaded', function() {
  console.log("El script de animacion inicio correctamente");
  const textElement = document.getElementById('typed-text');
  if (!textElement) {
     console.error("No se ecnontro el elemento con id='typed-text' en el html");
     return;

     textElement.style.fontSize = "3.5rem";
     textElement.style.fontWeight = "bold";
  }

    // Las frases que quieres mostrar
    const phrases = [
        'Yamil Aramayo',
        'Desarrollador Web',
        'Full Stack Developer'
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
            // Borra una letra
            textElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
        } else {
            // Escribe una letra
            textElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
        }

        // Tiempo de velocidad (en milisegundo)
        let typeSpeed = isDeleting ? 40 : 80;

        // Evaluacion del estado de la frase
        if (!isDeleting && charIndex === currentPhrase.length) {
            typeSpeed = 2000; // Pausa con la frase completa
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typeSpeed = 500; // Pausa antes de empezar la nueva frase
        }

        setTimeout(typeEffect, typeSpeed);
    }

    // Inicia el efecto
    typeEffect();
});