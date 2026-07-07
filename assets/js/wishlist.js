import {
    getStorage,
    setStorage
} from "./storage.js";

const STORAGE_KEY = "wishlist";

export function getWishlist() {

    return getStorage(STORAGE_KEY, []);

}

export function saveWishlist(wishlist) {

    setStorage(STORAGE_KEY, wishlist);

}

export function addToWishlist(productId) {

    const wishlist = getWishlist();

    if (!wishlist.includes(productId)) {

        wishlist.unshift(productId);

        saveWishlist(wishlist);

    }

    return wishlist;

}

export function removeFromWishlist(productId) {

    const wishlist = getWishlist().filter(
        id => id !== productId
    );

    saveWishlist(wishlist);

    return wishlist;

}

export function toggleWishlist(productId) {

    if (isInWishlist(productId)) {

        return removeFromWishlist(productId);

    }

    return addToWishlist(productId);

}

export function isInWishlist(productId) {

    return getWishlist().includes(productId);

}

export function clearWishlist() {

    saveWishlist([]);

}

export function getWishlistCount() {

    return getWishlist().length;

}