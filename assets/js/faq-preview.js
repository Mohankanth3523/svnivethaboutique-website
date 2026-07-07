import { getAllFaqs } from "./faq.js";

export async function renderFaqPreview() {

    const container = document.getElementById("faq-preview");

    if (!container) return;

    const faqs = (await getAllFaqs()).slice(0, 4);

    container.innerHTML = `
        <section class="section">

            <div class="container">

                <div class="section-header text-center">

                    <h2 class="section-title">
                        Frequently Asked Questions
                    </h2>

                    <p class="section-description">
                        Find answers to the most common customer questions.
                    </p>

                </div>

                <div class="grid grid-2">

                    ${faqs.map(faq => `

                        <article class="product-card">

                            <div class="product-content">

                                <h3 class="mb-16">
                                    ${faq.question}
                                </h3>

                                <p>
                                    ${faq.answer}
                                </p>

                            </div>

                        </article>

                    `).join("")}

                </div>

                <div class="text-center mt-48">

                    <a
                        href="faq.html"
                        class="hero-button hero-button-primary">

                        View All FAQs

                    </a>

                </div>

            </div>

        </section>
    `;

}