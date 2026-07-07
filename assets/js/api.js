import { loadProducts } from "./products.js";
import { loadCategories } from "./categories.js";
import { loadCollections } from "./collections.js";
import { loadBanners } from "./banners.js";
import { loadFaqs } from "./faq.js";
import { loadTestimonials } from "./testimonials.js";
import { loadInstagramPosts } from "./instagram.js";
import { fetchJson } from "./utils.js";

const SETTINGS_PATH = "./data/settings.json";

let settings = null;

export async function loadSettings() {

    if (settings) {
        return settings;
    }

    settings = await fetchJson(SETTINGS_PATH);

    return settings;

}

export async function initializeData() {

    const [
        settings,
        products,
        categories,
        collections,
        banners,
        faqs,
        testimonials,
        instagram
    ] = await Promise.all([

        loadSettings(),
        loadProducts(),
        loadCategories(),
        loadCollections(),
        loadBanners(),
        loadFaqs(),
        loadTestimonials(),
        loadInstagramPosts()

    ]);

    return {
        settings,
        products,
        categories,
        collections,
        banners,
        faqs,
        testimonials,
        instagram
    };

}