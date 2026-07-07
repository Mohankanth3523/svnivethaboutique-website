let toastContainer = null;

export function showToast(message, type = "success", duration = 3000) {

    if (!toastContainer) {

        toastContainer = document.createElement("div");
        toastContainer.className = "toast-container";

        document.body.appendChild(toastContainer);

    }

    const toast = document.createElement("div");

    toast.className = `toast toast-${type}`;

    toast.textContent = message;

    toastContainer.appendChild(toast);

    requestAnimationFrame(() => {

        toast.classList.add("show");

    });

    setTimeout(() => {

        toast.classList.remove("show");

        setTimeout(() => {

            toast.remove();

        }, 300);

    }, duration);

}

export function clearToasts() {

    if (!toastContainer) return;

    toastContainer.innerHTML = "";

}