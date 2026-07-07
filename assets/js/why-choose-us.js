export function renderWhyChooseUs() {

    const container = document.getElementById("why-choose-us");

    if (!container) return;

    container.innerHTML = `
        <section class="section">

            <div class="container">

                <div class="section-header text-center">

                    <h2 class="section-title">
                        Why Choose SV Nivetha Boutique
                    </h2>

                    <p class="section-description">
                        Premium craftsmanship, elegant designs, and personalized service.
                    </p>

                </div>

                <div class="grid grid-4">

                    <article class="product-card">

                        <div class="product-content">

                            <h3>Premium Quality</h3>

                            <p>
                                Carefully selected fabrics with premium stitching quality.
                            </p>

                        </div>

                    </article>

                    <article class="product-card">

                        <div class="product-content">

                            <h3>Custom Stitching</h3>

                            <p>
                                Customized fitting according to your measurements.
                            </p>

                        </div>

                    </article>

                    <article class="product-card">

                        <div class="product-content">

                            <h3>Latest Designs</h3>

                            <p>
                                Modern boutique collections inspired by current trends.
                            </p>

                        </div>

                    </article>

                    <article class="product-card">

                        <div class="product-content">

                            <h3>WhatsApp Support</h3>

                            <p>
                                Fast enquiry and order confirmation through WhatsApp.
                            </p>

                        </div>

                    </article>

                </div>

            </div>

        </section>
    `;

}