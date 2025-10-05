const animElems = document.querySelectorAll('.animate-left, .animate-right');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.2 });

animElems.forEach(elem => observer.observe(elem));




