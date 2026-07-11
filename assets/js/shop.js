import { loadProducts } from "./products.js";
import { applyFilters } from "./filters.js";
import { sortProducts } from "./sorting.js";
import { getQueryParam } from "./utils.js";
import {
    toggleWishlist,
    isInWishlist
} from "./wishlist.js";

let products = [];
let filteredProducts = [];

export async function initializeShop() {

    const container = document.getElementById("shop-products");

    if (!container) return;

    products = await loadProducts();

    filteredProducts = [...products];

    applyUrlFilters();

    renderProducts(container);

}

function applyUrlFilters() {

    const category = getQueryParam("category");
    const collection = getQueryParam("collection");
    const search = getQueryParam("search");
    const sort = getQueryParam("sort");

    filteredProducts = applyFilters(products, {
        category,
        collection
    });

    if (search) {

        const keyword = search.toLowerCase();

        filteredProducts = filteredProducts.filter(product =>

            product.name.toLowerCase().includes(keyword) ||

            product.description.toLowerCase().includes(keyword) ||

            product.category.toLowerCase().includes(keyword)

        );

    }

    filteredProducts = sortProducts(

        filteredProducts,

        sort || "newest"

    );

}

function renderProducts(container) {

    if (!filteredProducts.length) {

        container.innerHTML = `

            <div class="product-empty">

                <h2>No Products Found</h2>

                <p>
                    Try changing your search or filters.
                </p>

            </div>

        `;

        return;

    }

    container.innerHTML = filteredProducts.map(product => `

        <article class="product-card">

            <div class="product-image">

                <img
                    src="${product.thumbnail}"
                    alt="${product.name}"
                    loading="lazy">

                <button
                    class="wishlist-button ${isInWishlist(product.id) ? "active" : ""}"
                    data-id="${product.id}"
                    aria-label="Wishlist">

                    <i data-lucide="heart"></i>

                </button>

            </div>

            <div class="product-content">

                <div class="product-category">

                    ${product.category}

                </div>

                <h3 class="product-title">

                    ${product.name}

                </h3>

                <div class="product-price">

                    <span class="current-price">

                        ₹${product.price}

                    </span>

                    ${product.originalPrice ? `

                    <span class="original-price">

                        ₹${product.originalPrice}

                    </span>

                    ` : ""}

                </div>

                <a
                    href="product.html?id=${product.id}"
                    class="product-button">

                    View Details

                </a>

            </div>

        </article>

    `).join("");

    if (window.lucide) {

        lucide.createIcons();

    }

    const wishlistButtons = container.querySelectorAll(".wishlist-button");

    wishlistButtons.forEach(button => {

        button.addEventListener("click", event => {

            event.preventDefault();

            event.stopPropagation();

            const id = Number(button.dataset.id);

            toggleWishlist(id);

            button.classList.toggle(

                "active",

                isInWishlist(id)

            );

        });

    });

}