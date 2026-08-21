document.addEventListener('DOMContentLoaded', () => {
    
    /* ========================================================
       1. Efecto Typewriter (Máquina de escribir) en el Hero
       ======================================================== */
    const heroText = document.querySelector('.hero-content p');
    if (heroText) {
        const text = heroText.innerHTML;
        heroText.innerHTML = ''; // Limpiamos el texto inicial
        let i = 0;
        
        const typeWriter = () => {
            if (i < text.length) {
                heroText.innerHTML += text.charAt(i);
                i++;
                setTimeout(typeWriter, 35); // Velocidad (ms por letra)
            }
        };
        // Iniciar el efecto después de un pequeño retraso
        setTimeout(typeWriter, 800); 
    }

    /* ========================================================
       2. Lightbox (Modal Interactivo) para el Bloque de Imágenes
       ======================================================== */
    const galleryImages = document.querySelectorAll('.image-block img');
    
    galleryImages.forEach(img => {
        // Cambiamos el cursor para indicar que se puede hacer clic
        img.style.cursor = 'zoom-in'; 
        
        img.addEventListener('click', () => {
            // Crear el fondo oscuro (Overlay)
            const overlay = document.createElement('div');
            overlay.style.position = 'fixed';
            overlay.style.top = '0';
            overlay.style.left = '0';
            overlay.style.width = '100%';
            overlay.style.height = '100%';
            overlay.style.backgroundColor = 'rgba(15, 30, 40, 0.9)'; // Tono oscuro azulado
            overlay.style.zIndex = '9998';
            overlay.style.display = 'flex';
            overlay.style.justifyContent = 'center';
            overlay.style.alignItems = 'center';
            overlay.style.cursor = 'zoom-out';
            overlay.style.opacity = '0';
            overlay.style.transition = 'opacity 0.3s ease';
            
            // Clonar la imagen para mostrarla en el centro
            const imgClone = img.cloneNode();
            imgClone.style.maxWidth = '90%';
            imgClone.style.maxHeight = '90vh';
            imgClone.style.borderRadius = '16px';
            imgClone.style.boxShadow = '0 15px 40px rgba(0,0,0,0.5)';
            imgClone.style.transform = 'scale(0.8)';
            imgClone.style.transition = 'transform 0.3s ease';
            imgClone.style.zIndex = '9999';
            
            // Ensamblar todo en la pantalla
            overlay.appendChild(imgClone);
            document.body.appendChild(overlay);
            
            // Pequeño truco para activar la animación de entrada
            requestAnimationFrame(() => {
                overlay.style.opacity = '1';
                imgClone.style.transform = 'scale(1)';
            });
            
            // Cerrar el modal al hacer clic en cualquier lado
            overlay.addEventListener('click', () => {
                overlay.style.opacity = '0';
                imgClone.style.transform = 'scale(0.8)';
                // Esperar a que termine la animación antes de borrar el HTML
                setTimeout(() => overlay.remove(), 300);
            });
        });
    });
});