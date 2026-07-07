import { fetchJson } from "./utils.js";

const PRODUCTS_PATH = "./data/products.json";

let products = [];

export async function loadProducts() {

    if (products.length) {
        return products;
    }

    const data = await fetchJson(PRODUCTS_PATH);

    products = Array.isArray(data) ? data : [];

    return products;

}

export async function getAllProducts() {

    return await loadProducts();

}

export async function getProductById(id) {

    const items = await loadProducts();

    return items.find(product => String(product.id) === String(id)) || null;

}

export async function getProductBySlug(slug) {

    const items = await loadProducts();

    return items.find(product => product.slug === slug) || null;

}

export async function getProductsByCategory(category) {

    const items = await loadProducts();

    return items.filter(product => product.category === category);

}

export async function getFeaturedProducts(limit = 8) {

    const items = await loadProducts();

    return items
        .filter(product => product.featured)
        .sort((a, b) => a.displayOrder - b.displayOrder)
        .slice(0, limit);

}

export async function getTrendingProducts(limit = 8) {

    const items = await loadProducts();

    return items
        .filter(product => product.trending)
        .slice(0, limit);

}

export async function getBestSellerProducts(limit = 8) {

    const items = await loadProducts();

    return items
        .filter(product => product.bestSeller)
        .slice(0, limit);

}

export async function getNewArrivalProducts(limit = 8) {

    const items = await loadProducts();

    return items
        .filter(product => product.newArrival)
        .slice(0, limit);

}