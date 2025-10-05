document.addEventListener('DOMContentLoaded', () => {
    const container = document.querySelector('.testimonial-container');
    const slides = document.querySelectorAll('.testimonial-slide');
    const slideCount = slides.length;
    let index = 0;
    const slideWidth = 300; // Width of each slide
    const slideMargin = 20; // Margin between slides

    // Clone slides for infinite loop
    for (let i = 0; i < slideCount; i++) {
        const clone = slides[i].cloneNode(true);
        container.appendChild(clone);
    }

    function showSlide(newIndex) {
        container.style.transition = 'transform 0.5s ease-in-out';
        container.style.transform = `translateX(-${(slideWidth + slideMargin) * newIndex}px)`;
    }

    function nextSlide() {
        index++;
        showSlide(index);
        if (index >= slideCount) {
            setTimeout(() => {
                container.style.transition = 'none';
                container.style.transform = `translateX(0)`;
                index = 0;
            }, 500); // Match the transition duration
        }
    }

    function prevSlide() {
        if (index === 0) {
            index = slideCount;
            container.style.transition = 'none';
            container.style.transform = `translateX(-${(slideWidth + slideMargin) * index}px)`;
        }
        setTimeout(() => {
            container.style.transition = 'transform 0.5s ease-in-out';
            index--;
            showSlide(index);
        }, 0);
    }

    document.querySelector('.nav-button.next').addEventListener('click', nextSlide);
    document.querySelector('.nav-button.prev').addEventListener('click', prevSlide);

    // Auto-slide functionality
    setInterval(nextSlide, 3000); // Change slides every 3 seconds
});
