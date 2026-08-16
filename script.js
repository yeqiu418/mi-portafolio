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

// --- LÓGICA DEL MODAL ---
const navAbout = document.getElementById('navAbout');
const modalOverlay = document.getElementById('modalAboutMe');
const btnClose = document.getElementById('btnCloseModal');
const btnContact = document.getElementById('btnGoToContact');

// Abrir modal
if (navAbout && modalOverlay) {
    navAbout.addEventListener('click', (e) => {
        e.preventDefault();
        modalOverlay.classList.add('active');
    });
}

// Cerrar modal
const closeModal = () => {
    if (modalOverlay) modalOverlay.classList.remove('active');
};

if (btnClose) btnClose.addEventListener('click', closeModal);
if (btnContact) btnContact.addEventListener('click', closeModal);

// Cerrar al hacer clic en el fondo oscuro
if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });
}

// Cerrar al presionar la tecla Escape
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('active')) {
        closeModal();
    }
});

document.addEventListener('DOMContentLoaded', () => {
    fetch('data.json')
    .then(response => response.json())
    .then(data => renderAboutSection(data.about))
    .catch(error => console.error('Error al cargar el JSON', error));
});

function renderAboutSection(aboutData) {
    const infoList = document.getElementById('aboutInfoList');

    // 1. Inyectar lista de informacion personal
    const { edad, residencia, email, freelance } = aboutData.info;
    infoList.innerHTML = `
        <li><strong>Edad:</strong> ${edad}</li>
        <li><strong>Residencia:</strong> ${residencia}</li>
        <li><strong>E-mail:</strong> ${email}</li>
        <li><strong>Freelance:</strong> ${freelance}</li>
    `;

    // 2. Inyectar imagen/media
    // const { src, alt } = aboutData.media;
    // mediaContainer.innerHTML = `
       // <img src="${src}" alt="${alt}">
    // `;
}

// ESTA PARTE VA LO RELACIONADO CON EL LOGO

document.addEventListener('DOMContentLoaded', () => {
    const yaLogo = document.getElementById('yaTechLogo');

    if (yaLogo) {
        yaLogo.addEventListener('click', () => {
            const letterPath = yaLogo.querySelectorAll('.letter-path');

            letterPath.forEach(path => {
                path.style.animation = 'none';
                path.offsetHeight; // Forzar reflow en el navegador
                path.style.animation = 'drawStroke 1.8s ease-out forwards';
            });
        });
    }
});

// 1. Cargar la informacion desde contact.json
function renderContactSection(data) {
    if (!data.contacto) return;

    const titleEl = document.getElementById('contactTitle');
    const subEl = document.getElementById('contactSub');
    const msgEl = document.getElementById('contactMessage');
    const formEl = document.getElementById('contactForm');

    if (titleEl) titleEl.textContent = data.contacto.titulo;
    if (subEl) subEl.textContent = data.contacto.subtitulo;
    if (msgEl) msgEl.textContent = data.contacto.mensajeDisponibilidad;

    if (formEl && data.contacto.formspreeUrl) {
        formEl.action = data.contacto.formspreeUrl;
    }
}

// 2. Ejecutar la carga y el envio cuando el DOM este listo
document.addEventListener('DOMContentLoaded', () => {

    // LECTURA DE MI CONTACT.JSON
    fetch('contact.json')
    .then(response => {
        if (!response.ok) throw new Error('Error al cargar contact.json');
        return response.json();
    })
    .then(data => {
        renderContactSection(data);
    })
    .catch(error => console.error('Error cargando contact.json', error));

    // MANEJO DEL ENVIO CON FETCH (AJAX)
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();

            const submitBtn = this.querySelector('button[type="submit"]');
            if (submitBtn) submitBtn.disabled = true;

            const formData = new FormData(this);
            formStatus.textContent = 'Enviando mensaje...';
            formStatus.style.color = "#00d2d3";

            try {
                const response = await fetch(this.action, {
                    method: this.method,
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (response.ok) {
                    formStatus.textContent = "Mensaje enviado con exito! me pondre en contacto pronto.";
                    formStatus.style.color = "#00d2d3";
                    contactForm.reset();
                } else {
                    formStatus.textContent = "Error al enviar. Por favor verifique los datos."
                    formStatus.style.color = "#ff4757";
                }
            } catch (error) {
                formStatus.textContent = "Error de conexion. Intentalo de nuevo.";
                formStatus.style.color = "#ff4757";
            } finally {
                if (submitBtn) submitBtn.disabled = false
            }
        });
    }
});