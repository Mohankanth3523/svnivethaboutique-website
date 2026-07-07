export async function fetchJson(path) {

    try {

        const response = await fetch(path);

        if (!response.ok) {
            throw new Error(`Failed to load ${path}`);
        }

        return await response.json();

    } catch (error) {

        console.error(error);

        return null;

    }

}

export function getQueryParam(key) {

    const params = new URLSearchParams(window.location.search);

    return params.get(key);

}

export function getAllQueryParams() {

    return Object.fromEntries(
        new URLSearchParams(window.location.search)
    );

}

export function formatCurrency(value, symbol = "₹") {

    return `${symbol}${Number(value).toLocaleString("en-IN")}`;

}

export function debounce(callback, delay = 250) {

    let timer;

    return (...args) => {

        clearTimeout(timer);

        timer = setTimeout(() => {

            callback(...args);

        }, delay);

    };

}

export function createElement(tag, className = "", content = "") {

    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    if (content) {
        element.textContent = content;
    }

    return element;

}

export function clearElement(element) {

    if (!element) return;

    while (element.firstChild) {
        element.removeChild(element.firstChild);
    }

}

export function capitalize(text = "") {

    return text
        .replace(/-/g, " ")
        .replace(/\b\w/g, character => character.toUpperCase());

}

export function scrollToTop() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

export function generateWhatsAppUrl(number, message) {

    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

}