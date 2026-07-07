let currentSlide = 0;
let slides = [];
let autoPlay = null;

export function initializeHeroSlider() {

    slides = [...document.querySelectorAll(".hero-slide")];

    if (slides.length <= 1) {
        return;
    }

    startAutoPlay();

}

function startAutoPlay() {

    stopAutoPlay();

    autoPlay = setInterval(() => {

        nextSlide();

    }, 5000);

}

function stopAutoPlay() {

    if (autoPlay) {

        clearInterval(autoPlay);

        autoPlay = null;

    }

}

function nextSlide() {

    slides[currentSlide].classList.remove("active");

    currentSlide = (currentSlide + 1) % slides.length;

    slides[currentSlide].classList.add("active");

}

export function destroyHeroSlider() {

    stopAutoPlay();

}