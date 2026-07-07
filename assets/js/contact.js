import { loadSettings } from "./api.js";

export async function initializeContactPage() {

    const container = document.getElementById("contact-page");

    if (!container) return;

    const settings = await loadSettings();

    container.innerHTML = `

        <section class="section">

            <div class="container">

                <div class="section-header text-center">

                    <h1 class="section-title">
                        Contact Us
                    </h1>

                    <p class="section-description">
                        We'd love to hear from you.
                    </p>

                </div>

                <div class="grid grid-2">

                    <div class="product-card">

                        <div class="product-content">

                            <h3 class="mb-24">
                                Boutique Information
                            </h3>

                            <p class="mb-16">
                                <strong>Phone</strong><br>
                                ${settings.phone}
                            </p>

                            <p class="mb-16">
                                <strong>Email</strong><br>
                                ${settings.email}
                            </p>

                            <p class="mb-16">
                                <strong>Address</strong><br>
                                ${settings.address}
                            </p>

                            <p>
                                <strong>Business Hours</strong><br>
                                ${settings.businessHours}
                            </p>

                        </div>

                    </div>

                    <div class="product-card">

                        <div class="product-content">

                            <h3 class="mb-24">
                                WhatsApp Enquiry
                            </h3>

                            <p class="mb-32">
                                Chat directly with our boutique team for
                                product enquiries, customization, pricing
                                and order confirmation.
                            </p>

                            <a
                                href="https://wa.me/${settings.whatsappNumber}"
                                target="_blank"
                                rel="noopener"
                                class="product-whatsapp-button">

                                Chat on WhatsApp

                            </a>

                        </div>

                    </div>

                </div>

            </div>

        </section>

    `;

}