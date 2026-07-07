import { getProductById } from "./products.js";
import { getQueryParam } from "./utils.js";
import { initializeGallery } from "./gallery.js";
import { initializeVariants } from "./variants.js";

export async function initializeProductPage() {

    const container = document.getElementById("product-details");

    if (!container) return;

    const productId = getQueryParam("id");

    if (!productId) {

        container.innerHTML = "<h2>Product not found.</h2>";

        return;

    }

    const product = await getProductById(productId);

    if (!product) {

        container.innerHTML = "<h2>Product not found.</h2>";

        return;

    }

    initializeGallery(product.images);

    initializeVariants(product);

    renderProduct(container, product);

}

function renderProduct(container, product) {

    container.innerHTML = `

        <div class="product-layout">

            <div id="product-gallery">

                <img
                    id="product-main-image"
                    src="${product.images[0]}"
                    alt="${product.name}">

            </div>

            <div class="product-info">

                <div class="product-category">
                    ${product.category}
                </div>

                <h1 class="product-name">
                    ${product.name}
                </h1>

                <div class="product-price-group">

                    <span class="product-current-price">
                        ₹${product.price}
                    </span>

                    <span class="product-original-price">
                        ₹${product.originalPrice}
                    </span>

                </div>

                <p class="product-description">
                    ${product.description}
                </p>

                <button
                    id="product-whatsapp-button"
                    class="product-whatsapp-button">

                    WhatsApp Enquiry

                </button>

            </div>

        </div>

    `;

}