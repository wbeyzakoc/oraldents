const track = document.querySelector('#full-slider .slider-track');
const slides = Array.from(track.children);
const nextBtn = document.querySelector('#full-slider .next');
const prevBtn = document.querySelector('#full-slider .prev');

let index = 0;

function updateSlider() {
    track.style.transform = `translateX(-${index * 100}%)`;
}

nextBtn.addEventListener('click', () => {
    index = (index + 1) % slides.length;
    updateSlider();
});

prevBtn.addEventListener('click', () => {
    index = (index - 1 + slides.length) % slides.length;
    updateSlider();
});
