import { fetchJson } from "./utils.js";

const INSTAGRAM_PATH = "./data/instagram.json";

let posts = [];

export async function loadInstagramPosts() {

    if (posts.length) {
        return posts;
    }

    const data = await fetchJson(INSTAGRAM_PATH);

    posts = Array.isArray(data) ? data : [];

    return posts;

}

export async function getAllInstagramPosts() {

    return await loadInstagramPosts();

}

export async function getInstagramGallery(limit = 8) {

    const items = await loadInstagramPosts();

    return items
        .sort((a, b) => a.displayOrder - b.displayOrder)
        .slice(0, limit);

}

export async function getInstagramPostById(id) {

    const items = await loadInstagramPosts();

    return items.find(
        item => item.id === id
    ) || null;

}