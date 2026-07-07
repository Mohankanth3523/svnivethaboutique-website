let activeModal = null;

export function openModal(modalId) {

    const modal = document.getElementById(modalId);

    if (!modal) return;

    activeModal = modal;

    modal.classList.add("active");

    document.body.classList.add("modal-open");

}

export function closeModal(modalId) {

    const modal = document.getElementById(modalId);

    if (!modal) return;

    modal.classList.remove("active");

    document.body.classList.remove("modal-open");

    activeModal = null;

}

export function closeActiveModal() {

    if (!activeModal) return;

    activeModal.classList.remove("active");

    document.body.classList.remove("modal-open");

    activeModal = null;

}

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeActiveModal();

    }

});

document.addEventListener("click", event => {

    if (
        activeModal &&
        event.target === activeModal
    ) {

        closeActiveModal();

    }

});