import { getWishlist } from "./wishlist.js";
import { getProductById } from "./products.js";
import { formatCurrency } from "./utils.js";

export async function initializeWishlistPage() {

    const container = document.getElementById("wishlist-products");

    if (!container) return;

    const wishlist = getWishlist();

    if (!wishlist.length) {

        container.innerHTML = `
            <div class="product-empty">

                <h2>Your wishlist is empty.</h2>

                <p>
                    Save your favourite products to view them here.
                </p>

                <a
                    href="shop.html"
                    class="product-button">

                    Continue Shopping

                </a>

            </div>
        `;

        return;

    }

    const products = await Promise.all(
        wishlist.map(id => getProductById(id))
    );

    container.innerHTML = products
        .filter(Boolean)
        .map(product => `

            <article class="product-card">

                <div class="product-image">

                    <img
                        src="${product.thumbnail}"
                        alt="${product.name}"
                        loading="lazy">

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

        `).join("");

}