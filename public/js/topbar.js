const topbar = document.getElementById("topbar");
const menuToggle = document.getElementById("menuToggle");

let lastScrollY = window.scrollY;
let isHidden = false;

// Menü butonu: topbarı göster/gizle
if (menuToggle) {
    menuToggle.addEventListener("click", () => {
        topbar.classList.toggle("hidden");
        isHidden = topbar.classList.contains("hidden");
    });
}

// Scroll davranışları: aşağı kaydırırken gizle, yukarı kaydırırken göster
const onScroll = () => {
    const currentY = window.scrollY;

    // scrolled sınıfı — küçültülmüş bar görünümü
    if (currentY > 20) {
        topbar.classList.add("scrolled");
    } else {
        topbar.classList.remove("scrolled");
    }

    // Yön bazlı gizleme/gösterme (mobil/desktop)
    const scrollingDown = currentY > lastScrollY;
    if (!isHidden) {
        if (scrollingDown && currentY > 120) {
            topbar.classList.add("hidden");
        } else {
            topbar.classList.remove("hidden");
        }
    }

    lastScrollY = currentY;
};

window.addEventListener("scroll", onScroll, { passive: true });

// Aktif link vurgusu
const setActiveLink = () => {
    const links = document.querySelectorAll('.topbar .left a, .topbar .right a, .dropbtn');
    const currentPath = window.location.pathname.replace(/\/$/, "");
    links.forEach((link) => {
        const href = link.getAttribute('href');
        if (!href) return;

        // Anchor (#home gibi) ise sayfa üst kısmında aktif olsun
        if (href.startsWith('#')) {
            if (href === '#home' && window.scrollY < 200) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
            return;
        }

        // Sayfa eşleşmesi
        try {
            const url = new URL(href, window.location.origin);
            const linkPath = url.pathname.replace(/\/$/, "");
            if (currentPath.endsWith(linkPath)) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        } catch (_) {
            // geçersiz URL — görmezden gel
        }
    });
};

window.addEventListener('DOMContentLoaded', setActiveLink);
window.addEventListener('scroll', setActiveLink, { passive: true });

// Mobilde dropdown tıklanınca aç/kapa
const initMobileDropdown = () => {
    const dropdown = document.querySelector('.dropdown');
    const btn = document.querySelector('.dropbtn');
    if (!dropdown || !btn) return;

    const toggle = (e) => {
        // Desktop'ta hover çalıştığı için sadece küçük ekranlarda tıkla
        if (window.matchMedia('(max-width: 768px)').matches) {
            e.preventDefault();
            dropdown.classList.toggle('active');
        }
    };

    btn.addEventListener('click', toggle);

    // Dışarı tıklayınca kapat
    document.addEventListener('click', (e) => {
        if (!dropdown.contains(e.target) && !btn.contains(e.target)) {
            dropdown.classList.remove('active');
        }
    });
};

window.addEventListener('DOMContentLoaded', initMobileDropdown);
