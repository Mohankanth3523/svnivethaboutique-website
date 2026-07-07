import { fetchJson } from "./utils.js";

const TESTIMONIALS_PATH = "./data/testimonials.json";

let testimonials = [];

export async function loadTestimonials() {

    if (testimonials.length) {
        return testimonials;
    }

    const data = await fetchJson(TESTIMONIALS_PATH);

    testimonials = Array.isArray(data) ? data : [];

    return testimonials;

}

export async function getAllTestimonials() {

    return await loadTestimonials();

}

export async function getFeaturedTestimonials() {

    const items = await loadTestimonials();

    return items
        .filter(item => item.featured)
        .sort((a, b) => a.displayOrder - b.displayOrder);

}

export async function getTestimonialById(id) {

    const items = await loadTestimonials();

    return items.find(
        item => item.id === id
    ) || null;

}