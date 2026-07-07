import { loadSettings } from "./api.js";

export async function initializeAboutPage() {

    const container = document.getElementById("about-page");

    if (!container) return;

    const settings = await loadSettings();

    container.innerHTML = `

        <section class="section">

            <div class="container">

                <div class="section-header text-center">

                    <h1 class="section-title">
                        About ${settings.websiteName}
                    </h1>

                    <p class="section-description">
                        Crafting premium boutique fashion with elegance,
                        quality and personalized service.
                    </p>

                </div>

                <div class="grid grid-2">

                    <div>

                        <img
                            src="assets/images/about/about.webp"
                            alt="${settings.websiteName}"
                            class="rounded shadow-lg">

                    </div>

                    <div>

                        <h2 class="mb-24">
                            Our Story
                        </h2>

                        <p class="mb-24">
                            ${settings.websiteName} specializes in premium
                            boutique collections including customized dresses,
                            sarees, designer outfits and professional stitching
                            services. Every outfit is crafted with attention to
                            detail and quality workmanship.
                        </p>

                        <h3 class="mb-16">
                            Why Choose Us
                        </h3>

                        <ul class="product-highlights">

                            <li>Premium Fabrics</li>

                            <li>Customized Stitching</li>

                            <li>Modern Boutique Designs</li>

                            <li>WhatsApp Order Support</li>

                            <li>Quality Finishing</li>

                        </ul>

                    </div>

                </div>

            </div>

        </section>

    `;

}