export function sortProducts(products, sortBy = "newest") {

    const sortedProducts = [...products];

    switch (sortBy) {

        case "oldest":

            sortedProducts.sort(
                (a, b) => a.displayOrder - b.displayOrder
            );

            break;

        case "price-low":

            sortedProducts.sort(
                (a, b) => a.price - b.price
            );

            break;

        case "price-high":

            sortedProducts.sort(
                (a, b) => b.price - a.price
            );

            break;

        case "discount":

            sortedProducts.sort(
                (a, b) => b.discount - a.discount
            );

            break;

        case "rating":

            sortedProducts.sort(
                (a, b) => b.rating - a.rating
            );

            break;

        case "a-z":

            sortedProducts.sort(
                (a, b) => a.name.localeCompare(b.name)
            );

            break;

        case "z-a":

            sortedProducts.sort(
                (a, b) => b.name.localeCompare(a.name)
            );

            break;

        case "trending":

            sortedProducts.sort(
                (a, b) => Number(b.trending) - Number(a.trending)
            );

            break;

        case "best-seller":

            sortedProducts.sort(
                (a, b) => Number(b.bestSeller) - Number(a.bestSeller)
            );

            break;

        case "newest":
        default:

            sortedProducts.sort(
                (a, b) => b.displayOrder - a.displayOrder
            );

            break;

    }

    return sortedProducts;

}