document.addEventListener('DOMContentLoaded', () => {
    const navAbout = document.getElementById('navAbout');
    const modaOverlay = document.getElementById('modalAboutMe');

    if (navAbout && modaOverlay) {
        navAbout.addEventListener('click', async (e) => {
            // Evita redirigir a otra pagina
            e.preventDefault();

            // Cargar el archivo de la carpeta solo si el modal esta vacio
            if (modalOverlay.children.length === 0) {
                try {
                    const response = await fetch('about-me/about.html');

                    // Validamos que la respuesta HTTP sea correcta (ej. que nos de error 404)
                    if (!response.ok) {
                        throw new Error(`No se pudo encontrar el archivo (Status: ${response.status})`);
                    }

                    const htmlContent = await response.text();
                    modaOverlay.innerHTML = htmlContent;

                    // Le pasamos modalOverlay a la funcion
                    setupModalEvents(modaOverlay);
                } catch (error) {
                    console.error('Error al cargar la tarjeta About Me:', error);
                    return; // Detiee la ejecucion si falla el fetch
                }
            }

            // Muestra el modal en la pantalla
            modaOverlay.classList.add('active');
        });

    }

    // Recibimos el contenedor del modal como parametro (container)
    function setupModalEvents(container) {
        const btnClose = container.querySelector('#btnCloseModal');
        const btnContact = container.querySelector('#btnGoToContact');

        const closeModal = () => container.classList.remove('active');

        // Cerrar con la X
        if (btnClose) btnClose.addEventListener('click', closeModal);

        // Cerrar con el enlace de contacto
        if (btnContact) btnContact.addEventListener('click', closeModal);

        // Cerrar al hacer clic en el fondo oscuro
        container.addEventListener('click', (e) => {
            if (e.target === container) closeModal();
        });

        // Cerrar al presionar la tecla Escape
        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && container.classList.contains('active')) {
                closeModal();
            }
        });
    }
});