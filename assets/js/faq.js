import { fetchJson } from "./utils.js";

const FAQ_PATH = "./data/faq.json";

let faqs = [];

export async function loadFaqs() {

    if (faqs.length) {
        return faqs;
    }

    const data = await fetchJson(FAQ_PATH);

    faqs = Array.isArray(data) ? data : [];

    return faqs;

}

export async function getAllFaqs() {

    return await loadFaqs();

}

export async function getFaqsByCategory(category) {

    const items = await loadFaqs();

    return items.filter(
        faq => faq.category === category
    );

}

export async function getFaqCategories() {

    const items = await loadFaqs();

    return [...new Set(items.map(faq => faq.category))];

}

export async function getFaqById(id) {

    const items = await loadFaqs();

    return items.find(
        faq => faq.id === id
    ) || null;

}