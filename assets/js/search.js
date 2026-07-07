import { loadProducts } from "./products.js";

export async function searchProducts(keyword = "") {

    const products = await loadProducts();

    const query = keyword.trim().toLowerCase();

    if (!query) {
        return products;
    }

    return products.filter(product => {

        return [

            product.name,
            product.sku,
            product.category,
            product.subcategory,
            product.collection,
            product.fabric,
            product.pattern,
            product.description

        ]
            .filter(Boolean)
            .some(value =>
                value.toString().toLowerCase().includes(query)
            );

    });

}

export async function searchByCategory(category) {

    const products = await loadProducts();

    return products.filter(product =>
        product.category === category
    );

}

export async function searchByCollection(collection) {

    const products = await loadProducts();

    return products.filter(product =>
        product.collection === collection
    );

}

export async function searchBySku(sku) {

    const products = await loadProducts();

    return products.find(product =>
        product.sku === sku
    ) || null;

}