/* ======================================================
   Netflix Clone – script.js
   ====================================================== */

// ---- FAQ Accordion ----
const faqList = document.getElementById('faq-list');
if (faqList) {
    faqList.addEventListener('click', e => {
        const btn = e.target.closest('.faq-q');
        if (!btn) return;

        const item = btn.closest('.faq-item');
        const isOpen = item.classList.contains('open');

        // Close all
        faqList.querySelectorAll('.faq-item').forEach(i => {
            i.classList.remove('open');
            i.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
        });

        // Toggle clicked
        if (!isOpen) {
            item.classList.add('open');
            btn.setAttribute('aria-expanded', 'true');
        }
    });
}

// ---- Email Form validation ----
function handleFormSubmit(formId) {
    const form = document.getElementById(formId);
    if (!form) return;

    form.addEventListener('submit', e => {
        e.preventDefault();
        const input = form.querySelector('.form-input');
        const email = input.value.trim();
        const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRe.test(email)) {
            input.style.borderColor = 'orange';
            input.focus();
            return;
        }

        input.style.borderColor = '';
        // Netflix-style redirect to signup
        window.open(`https://www.netflix.com/in/signup`, '_blank');
    });
}

handleFormSubmit('hero-form');
handleFormSubmit('bottom-form');
