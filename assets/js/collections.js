import { fetchJson } from "./utils.js";

const COLLECTIONS_PATH = "./data/collections.json";

let collections = [];

export async function loadCollections() {

    if (collections.length) {
        return collections;
    }

    const data = await fetchJson(COLLECTIONS_PATH);

    collections = Array.isArray(data) ? data : [];

    return collections;

}

export async function getAllCollections() {

    return await loadCollections();

}

export async function getFeaturedCollections() {

    const items = await loadCollections();

    return items
        .filter(collection => collection.featured)
        .sort((a, b) => a.displayOrder - b.displayOrder);

}

export async function getCollectionBySlug(slug) {

    const items = await loadCollections();

    return items.find(
        collection => collection.slug === slug
    ) || null;

}

export async function getCollectionById(id) {

    const items = await loadCollections();

    return items.find(
        collection => collection.id === id
    ) || null;

}