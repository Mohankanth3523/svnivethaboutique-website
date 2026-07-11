import { loadSettings } from "./api.js";

export async function renderHeader() {

    const container = document.getElementById("site-header");

    if (!container) return;

    const settings = await loadSettings();

    container.innerHTML = `

        <div class="announcement-bar">
            ${settings.announcementBar}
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

                            <li>
                                <a class="navigation-link" href="index.html">
                                    Home
                                </a>
                            </li>

                            <li>
                                <a class="navigation-link" href="shop.html">
                                    Shop
                                </a>
                            </li>

                            <li>
                                <a class="navigation-link" href="about.html">
                                    About
                                </a>
                            </li>

                            <li>
                                <a class="navigation-link" href="contact.html">
                                    Contact
                                </a>
                            </li>

                            <li>
                                <a class="navigation-link" href="faq.html">
                                    FAQ
                                </a>
                            </li>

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

                    </div>

                </div>

            </div>

        </header>

        <!-- Mobile Bottom Navigation -->

        <nav class="mobile-bottom-nav">

            <a href="index.html" class="bottom-nav-item">

                <i data-lucide="house"></i>

                <span>Home</span>

            </a>

            <a href="about.html" class="bottom-nav-item">

             <i data-lucide="building-2"></i>

                <span>About</span>

            </a>

            <a href="shop.html" class="bottom-nav-item">

                <i data-lucide="shopping-bag"></i>

                <span>Shop</span>

            </a>

            <a href="wishlist.html" class="bottom-nav-item">

                <i data-lucide="heart"></i>

                <span>Wishlist</span>

            </a>

            <a
                href="https://wa.me/${settings.whatsappNumber}"
                target="_blank"
                rel="noopener"
                class="bottom-nav-item">

                <i data-lucide="message-circle"></i>

                <span>WhatsApp</span>

            </a>

        </nav>

    `;

    if (window.lucide) {

        lucide.createIcons();

    }

}