export function applyFilters(products, filters = {}) {

    if (!Array.isArray(products)) {
        return [];
    }

    return products.filter(product => {

        if (
            filters.category &&
            product.category !== filters.category
        ) {
            return false;
        }

        if (
            filters.collection &&
            product.collection !== filters.collection
        ) {
            return false;
        }

        if (
            filters.color &&
            Array.isArray(product.colors) &&
            !product.colors.includes(filters.color)
        ) {
            return false;
        }

        if (
            filters.size &&
            Array.isArray(product.sizes) &&
            !product.sizes.includes(filters.size)
        ) {
            return false;
        }

        if (
            filters.fabric &&
            product.fabric !== filters.fabric
        ) {
            return false;
        }

        if (
            filters.pattern &&
            product.pattern !== filters.pattern
        ) {
            return false;
        }

        if (
            filters.occasion &&
            product.occasion !== filters.occasion
        ) {
            return false;
        }

        if (
            filters.availability &&
            product.availability !== filters.availability
        ) {
            return false;
        }

        if (
            filters.minPrice &&
            product.price < Number(filters.minPrice)
        ) {
            return false;
        }

        if (
            filters.maxPrice &&
            product.price > Number(filters.maxPrice)
        ) {
            return false;
        }

        if (
            filters.discount &&
            product.discount < Number(filters.discount)
        ) {
            return false;
        }

        return true;

    });

}

export function resetFilters() {

    return {
        category: "",
        collection: "",
        color: "",
        size: "",
        fabric: "",
        pattern: "",
        occasion: "",
        availability: "",
        minPrice: "",
        maxPrice: "",
        discount: ""
    };

}