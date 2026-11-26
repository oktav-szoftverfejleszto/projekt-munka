import { API_URL, CART_URL } from "./api.js";

async function updateCartCount() {
    const cartCount = document.getElementById("cart-count");

    if (!cartCount) {
        return;
    }

    try {
        const response = await fetch(
            `${API_URL}/${CART_URL}/cart-get.php`
        );

        const data = await response.json();

        const cart = data.cart || {};

        const total_quantity = Object.values(cart).reduce(
            (sum, quantity) => sum + Number(quantity),
            0
        );

        cartCount.textContent = total_quantity > 0 ? `(${total_quantity})` : "";

    } catch (error) {
        console.error("Could not load cart count:", error);
    }
}

document.addEventListener("DOMContentLoaded", updateCartCount);

window.addEventListener("cartUpdated", updateCartCount);