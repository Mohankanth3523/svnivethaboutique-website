import { fetchJson } from "./utils.js";

const CATEGORIES_PATH = "./data/categories.json";

let categories = [];

export async function loadCategories() {

    if (categories.length) {
        return categories;
    }

    const data = await fetchJson(CATEGORIES_PATH);

    categories = Array.isArray(data) ? data : [];

    return categories;

}

export async function getAllCategories() {

    return await loadCategories();

}

export async function getFeaturedCategories() {

    const items = await loadCategories();

    return items
        .filter(category => category.featured)
        .sort((a, b) => a.displayOrder - b.displayOrder);

}

export async function getCategoryBySlug(slug) {

    const items = await loadCategories();

    return items.find(
        category => category.slug === slug
    ) || null;

}

export async function getCategoryById(id) {

    const items = await loadCategories();

    return items.find(
        category => category.id === id
    ) || null;

}