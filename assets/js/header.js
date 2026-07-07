import { loadSettings } from "./api.js";

export async function renderHeader() {

    const container = document.getElementById("site-header");

    if (!container) return;

    const settings = await loadSettings();

    container.innerHTML = `
        <div class="announcement-bar">
            Premium Boutique Collection • WhatsApp Enquiry Available
        </div>

        <header class="site-header">

            <div class="container">

                <div class="header-wrapper">

                    <a href="index.html" class="site-logo">

                        <img
                            src="${settings.logo}"
                            alt="${settings.websiteName}">

                        <span class="site-logo-text">
                            ${settings.websiteName}
                        </span>

                    </a>

                    <nav class="main-navigation">

                        <ul class="navigation-list">

                            <li><a class="navigation-link" href="index.html">Home</a></li>
                            <li><a class="navigation-link" href="shop.html">Shop</a></li>
                            <li><a class="navigation-link" href="about.html">About</a></li>
                            <li><a class="navigation-link" href="contact.html">Contact</a></li>
                            <li><a class="navigation-link" href="faq.html">FAQ</a></li>

                        </ul>

                    </nav>

                    <div class="header-actions">

                        <a
                            class="header-icon"
                            href="wishlist.html"
                            aria-label="Wishlist">

                            <i data-lucide="heart"></i>

                        </a>

                        <a
                            class="header-icon"
                            href="https://wa.me/${settings.whatsappNumber}"
                            target="_blank"
                            rel="noopener"
                            aria-label="WhatsApp">

                            <i data-lucide="message-circle"></i>

                        </a>

                        <button
                            class="mobile-menu-button"
                            aria-label="Open Menu">

                            <i data-lucide="menu"></i>

                        </button>

                    </div>

                </div>

            </div>

        </header>

        <nav class="mobile-navigation">

            <div class="mobile-menu-header">

                <button
                    class="mobile-close-button"
                    aria-label="Close Menu">

                    <i data-lucide="x"></i>

                </button>

            </div>

            <ul class="navigation-list">

                <li><a class="navigation-link" href="index.html">Home</a></li>

                <li><a class="navigation-link" href="shop.html">Shop</a></li>

                <li><a class="navigation-link" href="about.html">About</a></li>

                <li><a class="navigation-link" href="contact.html">Contact</a></li>

                <li><a class="navigation-link" href="faq.html">FAQ</a></li>

                <li class="mobile-divider"></li>

                <li>

                    <a
                        class="navigation-link"
                        href="wishlist.html">

                        <i data-lucide="heart"></i>

                        <span>Wishlist</span>

                    </a>

                </li>

                <li>

                    <a
                        class="navigation-link"
                        href="https://wa.me/${settings.whatsappNumber}"
                        target="_blank"
                        rel="noopener">

                        <i data-lucide="message-circle"></i>

                        <span>WhatsApp</span>

                    </a>

                </li>

            </ul>

        </nav>
    `;

    if (window.lucide) {
        lucide.createIcons();
    }

    const menuButton = container.querySelector(".mobile-menu-button");
    const closeButton = container.querySelector(".mobile-close-button");
    const mobileNavigation = container.querySelector(".mobile-navigation");

    menuButton.addEventListener("click", () => {

        mobileNavigation.classList.add("active");

    });

    closeButton.addEventListener("click", () => {

        mobileNavigation.classList.remove("active");

    });

    const mobileLinks = container.querySelectorAll(".mobile-navigation .navigation-link");

    mobileLinks.forEach(link => {

        link.addEventListener("click", () => {

            mobileNavigation.classList.remove("active");

        });

    });

}