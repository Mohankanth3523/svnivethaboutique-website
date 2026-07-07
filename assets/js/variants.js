const selectedVariants = {
    color: "",
    size: "",
    customization: "",
    customerSaree: false,
    notes: ""
};

export function initializeVariants(product) {

    resetVariants();

    if (!product) return;

    if (product.colors?.length) {
        selectedVariants.color = product.colors[0];
    }

    if (product.sizes?.length) {
        selectedVariants.size = product.sizes[0];
    }

}

export function setColor(color) {

    selectedVariants.color = color;

}

export function setSize(size) {

    selectedVariants.size = size;

}

export function setCustomization(value) {

    selectedVariants.customization = value;

}

export function setCustomerSaree(value) {

    selectedVariants.customerSaree = Boolean(value);

}

export function setNotes(notes) {

    selectedVariants.notes = notes.trim();

}

export function getSelectedVariants() {

    return {
        ...selectedVariants
    };

}

export function validateVariants(product) {

    if (
        product.colors?.length &&
        !selectedVariants.color
    ) {
        return false;
    }

    if (
        product.sizes?.length &&
        !selectedVariants.size
    ) {
        return false;
    }

    return true;

}

export function resetVariants() {

    selectedVariants.color = "";
    selectedVariants.size = "";
    selectedVariants.customization = "";
    selectedVariants.customerSaree = false;
    selectedVariants.notes = "";

}