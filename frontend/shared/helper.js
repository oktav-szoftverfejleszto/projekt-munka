import { API_URL, USERS_URL, PRODUCTS_URL } from "./api.js";
import { showMessage } from "./message_window.js";


export async function getUserDataHelper() {
    try {
        const response = await fetch(`${API_URL}/${USERS_URL}/users-me.php`);
        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }
        const userData = await response.json();

        if (userData.success === true) {
            return userData;
        }
        
        showMessage(userData.message);
        return false;

    } catch (error) {
        console.error("User data error:", error);
        showMessage("Unable to retrieve user information.");
        return false;
    }
}


export async function getUsersHelper() {
    const response = await fetch(`${API_URL}/${USERS_URL}/users-get.php`);
    const users = await response.json();
    return users;

}

export async function getProductsHelper() {
    const response = await fetch(`${API_URL}/${PRODUCTS_URL}/products-get.php`);
    const products = await response.json();
    return products;

}