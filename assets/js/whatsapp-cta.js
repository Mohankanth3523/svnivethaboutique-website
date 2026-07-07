import { loadSettings } from "./api.js";

export async function renderWhatsAppCTA() {

    const container = document.getElementById("whatsapp-cta");

    if (!container) return;

    const settings = await loadSettings();

    container.innerHTML = `
        <section class="section">

            <div class="container">

                <div class="product-card text-center p-48">

                    <h2 class="section-title">
                        Need Help Choosing the Perfect Outfit?
                    </h2>

                    <p class="section-description mb-32">
                        Chat directly with our boutique team for product details,
                        customization, size guidance and order enquiries.
                    </p>

                    <a
                        href="https://wa.me/${settings.whatsappNumber}"
                        target="_blank"
                        rel="noopener"
                        class="hero-button hero-button-primary">

                        Chat on WhatsApp

                    </a>

                </div>

            </div>

        </section>
    `;

}