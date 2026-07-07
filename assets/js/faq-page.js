import { getAllFaqs } from "./faq.js";

export async function initializeFaqPage() {

    const container = document.getElementById("faq-page");

    if (!container) return;

    const faqs = await getAllFaqs();

    container.innerHTML = `

        <section class="section">

            <div class="container">

                <div class="section-header text-center">

                    <h1 class="section-title">

                        Frequently Asked Questions

                    </h1>

                    <p class="section-description">

                        Find answers to the most common questions about our boutique.

                    </p>

                </div>

                <div class="grid">

                    ${faqs.map(faq => `

                        <article class="product-card">

                            <div class="product-content">

                                <span class="product-category">

                                    ${faq.category}

                                </span>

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

            </div>

        </section>

    `;

}