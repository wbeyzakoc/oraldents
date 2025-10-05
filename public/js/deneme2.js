document.addEventListener('DOMContentLoaded', function () {
    const section = document.querySelector('.cekim-section');
    const curuk = document.querySelector('.curuk-img');
    if (!section || !curuk) return;

    const startPercent = 0.3; // section'un %30'u göründüğünde hareket başlasın

    function updateCurukPosition() {
        const rect = section.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        // Section ekrandan tamamen çıktıysa sıfırla
        if (rect.bottom <= 0 || rect.top >= windowHeight) {
            curuk.style.transform = `translate(0, 0)`;
            return;
        }

        // Görünürlük oranı (0–1)
        let visibleRatio = 1 - rect.top / windowHeight;

        // startPercent’ten önce hareket başlamasın
        visibleRatio = Math.max(0, visibleRatio - startPercent) / (1 - startPercent);

        // Çapraz kayma mesafesi
        const moveX = -visibleRatio * 300; // sola kayma
        const moveY = -visibleRatio * 200; // yukarı kayma

        curuk.style.transform = `translate(${moveX}px, ${moveY}px)`;
    }

    window.addEventListener('scroll', updateCurukPosition);
    window.addEventListener('resize', updateCurukPosition);
    updateCurukPosition();
});
