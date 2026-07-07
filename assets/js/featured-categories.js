import { getFeaturedCategories } from "./categories.js";

export async function renderFeaturedCategories() {

    const container = document.getElementById("featured-categories");

    if (!container) return;

    const categories = await getFeaturedCategories();

    if (!categories.length) return;

    container.innerHTML = `
        <section class="featured-categories">

            <div class="container">

                <div class="section-header text-center">

                    <h2 class="section-title">
                        Shop By Category
                    </h2>

                    <p class="section-description">
                        Discover our premium boutique collections.
                    </p>

                </div>

                <div class="categories-grid">

                    ${categories.map(category => `

                        <a
                            href="category.html?category=${category.slug}"
                            class="category-card">

                            <div class="category-image">

                                <img
                                    src="${category.image}"
                                    alt="${category.name}"
                                    loading="lazy">

                            </div>

                            <div class="category-content">

                                <h3 class="category-title">
                                    ${category.name}
                                </h3>

                                <p class="category-description">
                                    ${category.description}
                                </p>

                                <div class="category-footer">

                                    <span class="category-count">
                                        ${category.productCount} Products
                                    </span>

                                    <span class="category-arrow">
                                        →
                                    </span>

                                </div>

                            </div>

                        </a>

                    `).join("")}

                </div>

            </div>

        </section>
    `;

}