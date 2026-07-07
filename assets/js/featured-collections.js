import { getFeaturedCollections } from "./collections.js";

export async function renderFeaturedCollections() {

    const container = document.getElementById("featured-collections");

    if (!container) {
        return;
    }

    const collections = await getFeaturedCollections();

    if (!collections.length) {
        return;
    }

    container.className = "featured-collections";

    container.innerHTML = `
        <section class="section">
            <div class="container">

                <div class="section-header text-center">

                    <h2 class="section-title">
                        Featured Collections
                    </h2>

                    <p class="section-description">
                        Discover our carefully curated boutique collections for every occasion.
                    </p>

                </div>

                <div class="collections-grid">

                    ${collections.map(collection => `
                        <article class="collection-card">

                            <div class="collection-image">
                                <img
                                    src="${collection.image}"
                                    alt="${collection.title}"
                                    loading="lazy">
                            </div>

                            <div class="collection-overlay"></div>

                            <div class="collection-content">

                                <h3 class="collection-title">
                                    ${collection.title}
                                </h3>

                                <p class="collection-description">
                                    ${collection.description}
                                </p>

                                <a
                                    href="shop.html?collection=${collection.slug}"
                                    class="collection-button">

                                    ${collection.buttonText}

                                </a>

                            </div>

                        </article>
                    `).join("")}

                </div>

            </div>
        </section>
    `;

}