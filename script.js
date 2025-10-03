// Toggle FAQ 
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const answer = question.next.nextElementSibling;
        const isOpen = answer.style.display === 'block';

        // Fecha todos 
        document.querySelectorAll('.faq-answer').forEach(a => a.style.display = 'none');

        // Abre se estava fechado
        if (!isOpen) {
            answer.style.display = 'block';
        }
    });
});

// Fade-in ao scroll

const faders = document.querySelectorAll('.benefit, .card');

const appearOptons = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver((entries,  observer) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('appear');
        observer.unobserve(entry.target);
    });
}, appearOptions);

faders.forEach(fader => {
    appearOnScroll.observe(fader);
});
