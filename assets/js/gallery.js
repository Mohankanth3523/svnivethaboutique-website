let images = [];
let currentIndex = 0;

export function initializeGallery(productImages = []) {

    images = Array.isArray(productImages)
        ? productImages
        : [];

    currentIndex = 0;

    renderGallery();

}

export function nextImage() {

    if (!images.length) return;

    currentIndex = (currentIndex + 1) % images.length;

    renderGallery();

}

export function previousImage() {

    if (!images.length) return;

    currentIndex =
        (currentIndex - 1 + images.length) % images.length;

    renderGallery();

}

export function selectImage(index) {

    if (
        index < 0 ||
        index >= images.length
    ) {
        return;
    }

    currentIndex = index;

    renderGallery();

}

export function getCurrentImage() {

    return images[currentIndex] || "";

}

function renderGallery() {

    const mainImage = document.getElementById("product-main-image");

    if (!mainImage) return;

    mainImage.src = getCurrentImage();

    mainImage.alt = "Product Image";

    updateThumbnails();

}

function updateThumbnails() {

    const thumbnails =
        document.querySelectorAll(".product-thumbnail");

    thumbnails.forEach((thumbnail, index) => {

        thumbnail.classList.toggle(
            "active",
            index === currentIndex
        );

    });

}