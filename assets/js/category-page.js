import {
    getCategoryBySlug
} from "./categories.js";

import {
    getAllProducts
} from "./products.js";

export async function renderCategoryPage() {

    const container = document.getElementById("category-page");

    if (!container) return;

    const params = new URLSearchParams(window.location.search);

    const slug = params.get("category");

    if (!slug) {

        container.innerHTML = `
            <section class="container">
                <h1>Category Not Found</h1>
                <p>No category was selected.</p>
            </section>
        `;

        return;

    }

    // IMPORTANT: categories.js is async
    const category = await getCategoryBySlug(slug);

    if (!category) {

        container.innerHTML = `
            <section class="container">
                <h1>Category Not Found</h1>
                <p>The requested category does not exist.</p>
            </section>
        `;

        return;

    }

    // IMPORTANT: products.js is async
    const allProducts = await getAllProducts();

    const products = allProducts.filter(product => {

        return (
            product.category === category.slug ||
            product.category === category.name ||
            product.categoryId === category.id
        );

    });

    container.innerHTML = `

        <section class="category-banner">

            <div class="container">

                <nav class="breadcrumb">

                    <a href="index.html">Home</a>

                    <span>/</span>

                    <a href="shop.html">Shop</a>

                    <span>/</span>

                    <span>${category.name}</span>

                </nav>

                <div class="category-banner-content">

                    <div class="category-banner-text">

                        <h1>${category.name}</h1>

                        <p>${category.description}</p>

                        <div class="category-count">

                            ${products.length} Products

                        </div>

                    </div>

                    <div class="category-banner-image">

                        <img
                            src="${category.image}"
                            alt="${category.name}"
                            loading="lazy">

                    </div>

                </div>

            </div>

        </section>

        <section class="category-products">

            <div class="container">

                <div class="product-grid">

                    ${
                        products.length
                            ? products.map(product => `

                                <article class="product-card">

                                    <a href="product.html?id=${product.id}">

                                        <img
                                            src="${product.thumbnail}"
                                            alt="${product.name}"
                                            loading="lazy">

                                        <div class="product-content">

                                            <h3>${product.name}</h3>

                                            <p>₹${product.price}</p>

                                        </div>

                                    </a>

                                </article>

                            `).join("")
                            : `

                                <div class="empty-state">

                                    <h2>No Products Found</h2>

                                    <p>Products will be added soon.</p>

                                </div>

                            `
                    }

                </div>

            </div>

        </section>

    `;

}