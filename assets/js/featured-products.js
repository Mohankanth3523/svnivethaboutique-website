import { getFeaturedProducts } from "./products.js";
import { formatCurrency } from "./utils.js";

export async function renderFeaturedProducts() {

    const container = document.getElementById("featured-products");

    if (!container) return;

    const products = await getFeaturedProducts(8);

    if (!products.length) return;

    container.innerHTML = `
        <section class="product-grid-section">

            <div class="container">

                <div class="section-header text-center">

                    <h2 class="section-title">
                        Featured Products
                    </h2>

                    <p class="section-description">
                        Explore our premium boutique collection.
                    </p>

                </div>

                <div class="product-grid">

                    ${products.map(product => `

                        <article class="product-card">

                            <div class="product-image">

                                <img
                                    src="${product.thumbnail}"
                                    alt="${product.name}"
                                    loading="lazy">

                                <button
                                    class="product-wishlist"
                                    data-id="${product.id}"
                                    aria-label="Wishlist">

                                    ♥

                                </button>

                            </div>

                            <div class="product-content">

                                <div class="product-category">
                                    ${product.category}
                                </div>

                                <h3 class="product-title">
                                    ${product.name}
                                </h3>

                                <div class="product-rating">

                                    ★ ${product.rating}

                                    <span>
                                        (${product.reviewCount})
                                    </span>

                                </div>

                                <div class="product-price">

                                    <span class="current-price">

                                        ${formatCurrency(product.price)}

                                    </span>

                                    <span class="original-price">

                                        ${formatCurrency(product.originalPrice)}

                                    </span>

                                </div>

                                <a
                                    href="product.html?id=${product.id}"
                                    class="product-button">

                                    View Details

                                </a>

                            </div>

                        </article>

                    `).join("")}

                </div>

            </div>

        </section>
    `;

}