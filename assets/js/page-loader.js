import { initializeShop } from "./shop.js";
import { initializeProductPage } from "./product-page.js";
import { initializeAboutPage } from "./about.js";
import { initializeContactPage } from "./contact.js";
import { initializeFaqPage } from "./faq-page.js";
import { initializeWishlistPage } from "./wishlist-page.js";
import { renderCategoryPage } from "./category-page.js";

export async function initializeCurrentPage(page) {

    switch (page) {

        case "shop":

            await initializeShop();
            break;

        case "product":

            await initializeProductPage();
            break;

        case "about":

            await initializeAboutPage();
            break;

        case "contact":

            await initializeContactPage();
            break;

        case "faq":

            await initializeFaqPage();
            break;

        case "wishlist":

            await initializeWishlistPage();
            break;
        case "category":

        await renderCategoryPage();

    break;

        default:
            break;

    }

}