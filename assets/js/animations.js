const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.15
};

let observer = null;

export function initializeAnimations() {

    if (observer) return;

    observer = new IntersectionObserver(
        handleIntersection,
        observerOptions
    );

    document
        .querySelectorAll("[data-animate]")
        .forEach(element => {

            observer.observe(element);

        });

}

function handleIntersection(entries) {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const animation =
            entry.target.dataset.animate || "fade-up";

        entry.target.classList.add(animation);

        observer.unobserve(entry.target);

    });

}

export function animate(element, className) {

    if (!element) return;

    element.classList.add(className);

}

export function removeAnimation(element, className) {

    if (!element) return;

    element.classList.remove(className);

}

export function toggleAnimation(element, className) {

    if (!element) return;

    element.classList.toggle(className);

}