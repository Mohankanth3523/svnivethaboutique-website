import { initializeRouter } from "./router.js";
import { initializeData } from "./api.js";
import { initializeAnimations } from "./animations.js";
import { initializeCurrentPage } from "./page-loader.js";

import { renderHeader } from "./header.js";
import { renderFooter } from "./footer.js";

import { renderHero } from "./hero.js";
import { renderFeaturedCategories } from "./featured-categories.js";

import { renderFeaturedCollections } from "./featured-collections.js";

import { renderFeaturedProducts } from "./featured-products.js";
import { renderWhyChooseUs } from "./why-choose-us.js";
import { renderTestimonials } from "./testimonials-component.js";
import { renderInstagramGallery } from "./instagram-gallery.js";
import { renderFaqPreview } from "./faq-preview.js";
import { renderWhatsAppCTA } from "./whatsapp-cta.js";

document.addEventListener("DOMContentLoaded", initializeApplication);

async function initializeApplication() {

    try {

        const page = initializeRouter();

        await initializeData();

        await renderHeader();

        switch (page) {

            case "index":

                await renderHero();

                await renderFeaturedCategories();

                await renderFeaturedCollections();

                await renderFeaturedProducts();

                renderWhyChooseUs();

                await renderTestimonials();

                await renderInstagramGallery();

                await renderFaqPreview();

                await renderWhatsAppCTA();

                break;

            default:

                await initializeCurrentPage(page);

                break;

        }

        await renderFooter();

        initializeAnimations();

    } catch (error) {

        console.error(error);

    }

}