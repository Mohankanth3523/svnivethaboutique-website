import { generateWhatsAppUrl } from "./utils.js";
import { getSelectedVariants } from "./variants.js";

export function openWhatsApp(product, settings) {

    if (!product || !settings) {
        return;
    }

    const variants = getSelectedVariants();

    const message = buildMessage(product, variants);

    const url = generateWhatsAppUrl(
        settings.whatsappNumber,
        message
    );

    window.open(url, "_blank");

}

function buildMessage(product, variants) {

    return [
        "Hello, I am interested in this product.",
        "",
        `Product : ${product.name}`,
        `SKU : ${product.sku}`,
        `Category : ${product.category}`,
        `Price : ₹${product.price}`,
        `Color : ${variants.color || "-"}`,
        `Size : ${variants.size || "-"}`,
        `Customization : ${variants.customization || "-"}`,
        `Customer Saree : ${variants.customerSaree ? "Yes" : "No"}`,
        `Notes : ${variants.notes || "-"}`,
        "",
        "Please share more details."
    ].join("\n");

}