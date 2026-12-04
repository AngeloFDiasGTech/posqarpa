document.addEventListener('DOMContentLoaded', () => {
    const accordionButtons = document.querySelectorAll('.acordeao-button');
    const overlay = document.querySelector('.overlay');
    const closeBtn = document.getElementById('close-overlay');
    const firstButton = document.querySelector('#modulo1-button');

    function closeOverlay() {
        if (!overlay || overlay.style.display === 'none') {
            return;
        }
        overlay.style.display = 'none';
        document.body.style.overflow = '';
        if (firstButton) {
            firstButton.focus();
        }
    }

    accordionButtons.forEach(button => {
        button.addEventListener('click', () => {
            const item = button.closest('.acordeao-item');
            const content = document.getElementById(button.getAttribute('aria-controls'));
            const isExpanded = button.getAttribute('aria-expanded') === 'true';

            accordionButtons.forEach(otherButton => {
                const otherContent = document.getElementById(otherButton.getAttribute('aria-controls'));
                if (otherButton !== button) {
                    otherButton.classList.remove('ativo');
                    otherButton.setAttribute('aria-expanded', 'false');
                    otherContent.classList.remove('ativo');
                    otherButton.closest('.acordeao-item').classList.remove('ativo');
                }
            });

            if (isExpanded) {
                button.classList.remove('ativo');
                button.setAttribute('aria-expanded', 'false');
                if (content) {
                    content.classList.remove('ativo');
                }
                if (item) {
                    item.classList.remove('ativo');
                }
            } else {
                button.classList.add('ativo');
                button.setAttribute('aria-expanded', 'true');
                if (content) {
                    content.classList.add('ativo');
                }
                if (item) {
                    item.classList.add('ativo');
                }
            }
        });
    });

    if (overlay && closeBtn) {
        document.body.style.overflow = 'hidden';
        closeBtn.addEventListener('click', closeOverlay);

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                closeOverlay();
            }
        });
    }

    const cursorLight = document.querySelector('.cursor-light');
    if (cursorLight) {
        document.addEventListener('mousemove', (e) => {
            requestAnimationFrame(() => {
                cursorLight.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
            });
        });

        document.addEventListener('mouseleave', () => {
            cursorLight.style.opacity = '0';
        });

        document.addEventListener('mouseenter', () => {
            cursorLight.style.opacity = '0.3';
        });

        window.addEventListener('touchstart', () => {
            cursorLight.style.display = 'none';
        }, { once: true });
    }
});
