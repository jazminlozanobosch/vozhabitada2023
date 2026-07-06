document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.getElementById('nav-toggle');
    const navbar = document.querySelector('.navbar');

    navToggle.addEventListener('click', () => {
        const isOpen = navbar.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navbar.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navbar.classList.remove('open');
            navToggle.setAttribute('aria-expanded', 'false');
        });
    });

    const yearEl = document.getElementById('year');
    if (yearEl){
        yearEl.textContent = new Date().getFullYear();
    }

    const form = document.getElementById('contact-form');
    const feedback = document.getElementById('form-feedback');
    if (form){
        form.addEventListener('submit', (event) => {
            event.preventDefault();
            feedback.textContent = '¡Gracias! Te vamos a responder a la brevedad.';
            form.reset();
        });
    }
});
