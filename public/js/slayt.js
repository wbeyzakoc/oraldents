const positions = [


    {
        height: 420,
        z: 66,
        rotateY: 15,
        y: 0,
        clip: "polygon(0px 0px, 100% 7%, 100% 93%, 0px 100%)"
    },
    {
        height: 353,
        z: 46,
        rotateY: 6,
        y: 0,
        clip: "polygon(0px 0px, 100% 7%, 100% 93%, 0px 100%)"
    },
    {
        height: 310,
        z: 0,
        rotateY: 0,
        y: 0,
        clip: "polygon(0 0, 100% 0, 100% 100%, 0 100%)"
    },
    {
        height: 353,
        z: 54,
        rotateY: 348,
        y: 0,
        clip: "polygon(0px 7%, 100% 0px, 100% 100%, 0px 93%)"
    },
    {
        height: 420,
        z: 89,
        rotateY: -15,
        y: 0,
        clip: "polygon(0px 7%, 100% 0px, 100% 100%, 0px 93%)"
    },



];

class CircularSlider {
    constructor() {
        this.container = document.getElementById("sliderContainer");
        this.track = document.getElementById("sliderTrack");
        this.cards = Array.from(document.querySelectorAll(".card"));
        this.expandedCard = null;
        this.cardInfo = document.getElementById("cardInfo");
        this.cardTitle = document.getElementById("cardTitle");
        this.cardDesc = document.getElementById("cardDesc");
        this.closeBtn = document.getElementById("closeBtn");

        this.init();
    }

    init() {
        this.applyPositions();
        this.attachEvents();
    }

    applyPositions() {
        this.cards.forEach((card, index) => {
            const pos = positions[index];
            gsap.set(card, {
                height: pos.height,
                clipPath: pos.clip,
                transform: `translateZ(${pos.z}px) rotateY(${pos.rotateY}deg) translateY(${pos.y}px)`
            });
        });
    }

    expandCard(card) {
        if (this.expandedCard) return;

        this.expandedCard = card;
        const title = card.dataset.title;
        const desc = card.dataset.desc;

        this.cardTitle.textContent = title;
        this.cardDesc.textContent = desc;

        const rect = card.getBoundingClientRect();
        const clone = card.cloneNode(true);
        const overlay = clone.querySelector(".hover-overlay");
        if (overlay) overlay.remove();

        clone.style.position = "fixed";
        clone.style.left = rect.left + "px";
        clone.style.top = rect.top + "px";
        clone.style.width = rect.width + "px";
        clone.style.height = rect.height + "px";
        clone.style.margin = "0";
        clone.style.zIndex = "1000";
        clone.classList.add("clone");

        document.body.appendChild(clone);
        this.cardClone = clone;

        gsap.set(card, { opacity: 0 });
        this.track.classList.add("blurred");

        const maxHeight = window.innerHeight * 0.8;
        const finalWidth = 500;
        const finalHeight = Math.min(650, maxHeight);
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 1.8;

        gsap.to(clone, {
            width: finalWidth,
            height: finalHeight,
            left: centerX - finalWidth / 2,
            top: centerY - finalHeight / 2,
            clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
            transform: "translateZ(0) rotateY(0deg)",
            duration: 0.8,
            ease: "power2.out",
            onComplete: () => {
                this.cardInfo.classList.add("visible");
                this.closeBtn.classList.add("visible");
            }
        });
    }

    closeCard() {
        if (!this.expandedCard) return;

        this.cardInfo.classList.remove("visible");
        this.closeBtn.classList.remove("visible");

        const card = this.expandedCard;
        const clone = this.cardClone;
        const rect = card.getBoundingClientRect();
        const index = this.cards.indexOf(card);
        const pos = positions[index];

        gsap.to(clone, {
            width: rect.width,
            height: rect.height,
            left: rect.left,
            top: rect.top,
            clipPath: pos.clip,
            duration: 0.8,
            ease: "power2.out",
            onComplete: () => {
                clone.remove();
                gsap.set(card, { opacity: 1 });
                this.track.classList.remove("blurred");
                this.expandedCard = null;
                this.cardClone = null;
            }
        });
    }

    attachEvents() {
        this.cards.forEach((card) => {
            card.addEventListener("click", () => {
                if (!this.expandedCard) {
                    this.expandCard(card);
                }
            });
        });

        this.closeBtn.addEventListener("click", () => this.closeCard());

        // Sadece ESC tuşu ile kapatma kalsın
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && this.expandedCard) {
                this.closeCard();
            }
        });
    }
}

document.addEventListener("DOMContentLoaded", () => {
    new CircularSlider();
});

// Hover animasyonu dursun
const container = document.getElementById("sliderContainer");
container.addEventListener("mouseenter", () => {

});
