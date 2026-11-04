import { API_URL, PRODUCTS_URL } from "./api.js";

export async function getProductsHelper() {
    const response = await fetch(`${API_URL}/${PRODUCTS_URL}/products-get.php`);
    const products = await response.json();
    return products;
}