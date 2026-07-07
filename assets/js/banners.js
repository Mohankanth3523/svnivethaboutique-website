import { fetchJson } from "./utils.js";

const BANNERS_PATH = "./data/banners.json";

let banners = [];

export async function loadBanners() {

    if (banners.length) {
        return banners;
    }

    const data = await fetchJson(BANNERS_PATH);

    banners = Array.isArray(data) ? data : [];

    return banners;

}

export async function getAllBanners() {

    return await loadBanners();

}

export async function getActiveBanners() {

    const items = await loadBanners();

    return items
        .filter(banner => banner.active)
        .sort((a, b) => a.displayOrder - b.displayOrder);

}

export async function getBannerById(id) {

    const items = await loadBanners();

    return items.find(
        banner => banner.id === id
    ) || null;

}