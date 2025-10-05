// IntersectionObserver ile fotoğraf görünür olduğunda "slide-in" sınıfı eklenir.
document.addEventListener('DOMContentLoaded', function () {
    const img = document.querySelector('.yirmilik-container img');

    if (!img) return;

    const opts = {
        root: null,
        rootMargin: '0px 0px -10% 0px', // biraz önce tetiklesin
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                img.classList.add('slide-in');
                // Tek seferlik animasyon istiyorsanız observer.disconnect() ya da unobserve yapabilirsiniz:
                observer.unobserve(entry.target);
            }
        });
    }, opts);

    observer.observe(img);
});