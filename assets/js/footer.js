import { loadSettings } from "./api.js";

export async function renderFooter() {

    const container = document.getElementById("site-footer");

    if (!container) return;

    const settings = await loadSettings();

    container.innerHTML = `
        <footer class="site-footer">

            <div class="container">

                <div class="footer-container">

                    <div class="footer-brand">

                        <img
                            src="${settings.footerlogo}"
                            alt="${settings.websiteName}"
                            class="footer-logo">

                        <p class="footer-description">
                            ${settings.websiteDescription}
                        </p>

                    </div>

                    <div>

                        <h4 class="footer-title">
                            Quick Links
                        </h4>

                        <nav class="footer-links">

                            <a href="index.html">Home</a>
                            <a href="shop.html">Shop</a>
                            <a href="about.html">About</a>
                            <a href="contact.html">Contact</a>
                            <a href="faq.html">FAQ</a>

                        </nav>

                    </div>

                    <div>

                        <h4 class="footer-title">
                            Categories
                        </h4>

                        <nav class="footer-links">

                            <a href="category.html?category=customized-maxi-dresses">
                                Maxi Dresses
                            </a>

                            <a href="category.html?category=umbrella-tops">
                                Umbrella Tops
                            </a>

                            <a href="category.html?category=anarkali-dresses">
                                Anarkali
                            </a>

                            <a href="category.html?category=sarees">
                                Sarees
                            </a>

                        </nav>

                    </div>

                    <div>

                        <h4 class="footer-title">
                            Contact
                        </h4>

                        <div class="footer-contact">

                            <div class="footer-contact-item">
                                ${settings.phone}
                            </div>

                            <div class="footer-contact-item">
                                ${settings.email}
                            </div>

                            <div class="footer-contact-item">
                                ${settings.address}
                            </div>

                        </div>

                    </div>

                </div>

                <div class="footer-bottom">

    <div>

        <p>
            ${settings.copyright}
        </p>

        <p class="powered-by">
            Powered by
            <a href="https://www.mkzora.com"
               target="_blank"
               rel="noopener noreferrer">
                MKZORA
            </a>
        </p>

    </div>

    <div class="footer-bottom-links">

        <a href="privacy-policy.html">
            Privacy Policy
        </a>

        <a href="terms.html">
            Terms
        </a>

    </div>

</div>

            </div>

        </footer>
    `;

}