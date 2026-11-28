import { API_URL, USERS_URL, PRODUCTS_URL } from "./api.js";
import { showMessage } from "./message_window.js";


export async function getUserDataHelper() {
    const response = await fetch(`${API_URL}/${USERS_URL}/users-me.php`);
    if (response.status === 401) {
        return {
            success: true, user: { user_level: 0 }
        };
    }
    const userData = await response.json();
    if (userData.success === true) {
        return userData;
    }
    showMessage(userData.message);
    return false;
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