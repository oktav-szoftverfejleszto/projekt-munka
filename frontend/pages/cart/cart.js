import { API_URL, CART_URL, ORDERS_URL } from "../../shared/api.js";
import { getProductsHelper, getUserDataHelper } from "../../shared/helper.js";
import { showMessage } from "../../shared/message_window.js";
import { showToast } from "../../shared/toast_message.js";

"use strict";

let products = [];
let cartItems = [];

const table = document.getElementById("cart-table");
const message = document.getElementById("no-data");
const tbody = document.getElementById("table-body");

export function init() {
    getCartItems();
}

document.addEventListener("DOMContentLoaded", async () => {

    await getProducts();
    getCartItems();

    initConfirmDialog();
    tableEventListeners();

    document.getElementById("checkoutBtn").addEventListener("click", () => {
        confirmAction(() => {
            checkout();
        }, "Are you sure you want to place this order?");
    });
    document.getElementById("emptyBtn").addEventListener("click", () => {
        confirmAction(() => {
            emptyCart("Cart is cleared");
        }, "Are you sure you want to empty the cart?");
    });
});

function getCartItems() {
    tbody.innerHTML = "";
    const xhr = new XMLHttpRequest();
    xhr.open('GET', `${API_URL}/${CART_URL}/cart-get.php`, true);
    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            const data = JSON.parse(xhr.responseText);
            showTable(data.cart);
        }
    };
    xhr.send();
}

function showTable(data) {
    cartItems = Object.entries(data);

    if (cartItems.length === 0) {
        table.style.display = "none";
        message.style.display = "flex";
        document.querySelector(".cart-actions").style.display = "none";
        return;
    }

    message.style.display = "none";
    table.style.display = "table";
    document.querySelector(".cart-actions").style.display = "flex";

    for (const item of cartItems) {
        let productName = "";
        let price = 0;
        const quantity = item[1];
        for (const product of products) {
            if (product.id === parseInt(item[0])) {
                productName = product.name;
                price = product.net_price
                break;
            }
        }
        const totalPrice = price * quantity;

        const row = document.createElement("tr");
        row.dataset.id = item[0];
        row.innerHTML = `
        <td>${productName}</td>
        <td>${quantity}</td>
        <td>${totalPrice} HUF</td>
        <td>
            <button class="decrease-btn" data-id="${item[0]}">-</button>
            <button class="increase-btn" data-id="${item[0]}">+</button>
            <button class="remove-btn" data-id="${item[0]}">Remove</button>
        </td>
        `;
        tbody.appendChild(row);
    }
}

async function getProducts() {
    products = await getProductsHelper();
}


function initConfirmDialog() {
    const dialog = document.getElementById("confirmDialog");
    const cancelBtn = document.getElementById("cancelConfirm");
    const confirmBtn = document.getElementById("confirmAction");

    let confirmCallback = null;

    window.confirmAction = function (callback, message) {
        confirmCallback = callback;
        document.getElementById("confirmMessage").textContent = message;
        dialog.showModal();
    };

    cancelBtn.addEventListener("click", () => {
        dialog.close();
        confirmCallback = null;
    });

    confirmBtn.addEventListener("click", async () => {
        const callback = confirmCallback;
        confirmCallback = null;
        dialog.close();

        if (callback) {
            await callback();
        }
    });
}

function tableEventListeners() {
    tbody.addEventListener("click", (event) => {
        const decreaseBtn = event.target.closest(".decrease-btn");
        const increaseBtn = event.target.closest(".increase-btn");
        const removeBtn = event.target.closest(".remove-btn");

        if (decreaseBtn) {
            const productId = decreaseBtn.dataset.id;
            decreaseCartItem(productId);
            return;
        }

        if (increaseBtn) {
            const productId = increaseBtn.dataset.id;
            increaseCartItem(productId);
            return;
        }

        if (removeBtn) {
            const productId = removeBtn.dataset.id;
            removeCartItem(productId);
            return;
        }
    })
}

function decreaseCartItem(id) {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API_URL}/${CART_URL}/cart-decrease.php`, true);
    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            console.log(`Product with ID: ${id} -1 removed from cart`);
            showToast("One product removed from cart", "success")
            getCartItems();
            window.dispatchEvent(new Event("cartUpdated"));
        }
    };
    xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
    const params = `product_id=${encodeURIComponent(id)}`;
    xhr.send(params);
}

function increaseCartItem(id) {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API_URL}/${CART_URL}/cart-increase.php`, true);
    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            console.log(`Product with ID: ${id} +1 added to cart`);
            showToast("One product added to cart", "success")
            getCartItems();
            window.dispatchEvent(new Event("cartUpdated"));
        }
    };
    xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
    const params = `product_id=${encodeURIComponent(id)}`;
    xhr.send(params);
}

function removeCartItem(id) {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API_URL}/${CART_URL}/cart-remove.php?id=` + id, true);
    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            console.log(`All pc(s) of product with ID: ${id} removed from cart`);
            showToast("This product removed from cart", "info")
            getCartItems();
            window.dispatchEvent(new Event("cartUpdated"));
        }
    };
    xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
    const params = `product_id=${encodeURIComponent(id)}`;
    xhr.send(params);
}


async function checkout() {
    event.preventDefault();

    const user = await getUserDataHelper()
    if (user == false) {
        return;
    }

    const user_id = user.user.id;

    console.log("cartItems:", cartItems)

    for (const item of cartItems) {
        const product_id = parseInt(item[0]);
        const quantity = item[1];

        let totalPrice = 0;

        for (const product of products) {
            if (product.id === product_id) {
                totalPrice = product.net_price * quantity;
                break;
            }
        }

        const xhr = new XMLHttpRequest();
        xhr.open('POST', `${API_URL}/${ORDERS_URL}/orders-create.php`, true);
        xhr.onreadystatechange = function () {
            if (xhr.readyState === 4 && xhr.status === 200) {
                emptyCart("Order sent!");
            }
        };
        xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
        const params = `user_id=${encodeURIComponent(user_id)}&product_id=${encodeURIComponent(product_id)}&quantity=${encodeURIComponent(quantity)}&total_price=${encodeURIComponent(totalPrice)}`;
        xhr.send(params);
    }
}

function emptyCart(emptyText) {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', `${API_URL}/${CART_URL}/cart-delete.php`, true);
    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            getCartItems();
            showToast(emptyText, "info");
            getCartItems();
            window.dispatchEvent(new Event("cartUpdated"));
        }
    };
    xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
    xhr.send();
}