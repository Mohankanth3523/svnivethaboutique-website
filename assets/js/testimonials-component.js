import { getFeaturedTestimonials } from "./testimonials.js";

export async function renderTestimonials() {

    const container = document.getElementById("testimonials");

    if (!container) return;

    const testimonials = await getFeaturedTestimonials();

    if (!testimonials.length) return;

    container.innerHTML = `
        <section class="section">

            <div class="container">

                <div class="section-header text-center">

                    <h2 class="section-title">
                        What Our Customers Say
                    </h2>

                    <p class="section-description">
                        Trusted by hundreds of happy boutique customers.
                    </p>

                </div>

                <div class="grid grid-3">

                    ${testimonials.map(item => `

                        <article class="product-card">

                            <div class="product-content">

                                <img
                                    src="${item.image}"
                                    alt="${item.name}"
                                    width="72"
                                    height="72"
                                    class="rounded-full mb-16">

                                <h3 class="mb-8">
                                    ${item.name}
                                </h3>

                                <p class="caption mb-16">
                                    ${item.location}
                                </p>

                                <div class="product-rating mb-16">

                                    ${"★".repeat(item.rating)}

                                </div>

                                <p>
                                    ${item.message}
                                </p>

                            </div>

                        </article>

                    `).join("")}

                </div>

            </div>

        </section>
    `;

}