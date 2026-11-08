import { API_URL, ORDERS_URL } from "../../shared/api.js";
import { getProductsHelper, getUsersHelper } from "../../shared/helper.js";
import { showMessage } from "../../shared/message_window.js";

export function init() {
    searchOrders();
}


"use strict";

const statusSelect = document.getElementById('order_status');
const userSelect = document.getElementById('user');
const productSelect = document.getElementById('product');
const table = document.getElementById("orders-table");
const message = document.getElementById("no-data");
const tbody = document.getElementById("table-body");


let users = [];
let products = [];
let inputData;

document.addEventListener("DOMContentLoaded", async () => {

    userSelect.addEventListener("change", searchOrders);
    productSelect.addEventListener("change", searchOrders);
    statusSelect.addEventListener("input", searchOrders);

    initConfirmDialog();
    tableEventListeners();

    await getUsers();
    await getProducts();
    searchOrders();
});

function searchOrders() {

    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API_URL}/${ORDERS_URL}/orders-get.php`, true);
    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            const data = JSON.parse(xhr.responseText);
            console.log("data:", data)
            showTable(data);
        }
    };
    xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
    const params = `user_id=${encodeURIComponent(userSelect.value)}&product_id=${encodeURIComponent(productSelect.value)}&processed=${encodeURIComponent(statusSelect.value)}`;
    xhr.send(params);
}

function showTable(data) {
    inputData = data;
    if (inputData.length === 0) {
        table.style.display = "none";
        message.style.display = "block";
        return;
    }

    for (const item of inputData) {
        item.user_name = "-";
        item.product_name = "-";
        for (const user of users) {
            if (user.id === item.user_id) {
                item.user_name = user.name;
                break;
            }
        }
        for (const product of products) {
            if (product.id === item.product_id) {
                item.product_name = product.name;
                break;
            }
        }

        if (item.handled_at === null || item.handled_at === "") {
            item.handled_at = "-";
        }
    }
    table.style.display = "table";
    message.style.display = "none";
    tbody.innerHTML = "";
    for (const line of inputData) {
        const row = document.createElement("tr");
        row.dataset.id = line.id;
        row.innerHTML = `
        <td>${line.user_name}</td>
        <td>${line.product_name}</td>
        <td>${line.quantity}</td>
        <td>${line.date}</td>
        <td>${line.processed}</td>
        <td>${line.processed_at}</td>
        <td>${line.processed_by}</td>
        <td>
            <button class="delete-btn" data-id="${line.id}">
                Delete
            </button>
            <button class="process-btn" data-id="${line.id}">
                Process
            </button>
        </td>
        `;
        tbody.appendChild(row);
    }
}

async function getUsers() {
    users = await getUsersHelper();
    console.log("users:", users)
    for (const user of users) {
        const option = document.createElement('option');
        option.value = user.id;
        option.textContent = user.name;
        userSelect.appendChild(option);
    }
}

async function getProducts() {
    products = await getProductsHelper();
    for (const product of products) {
        const option = document.createElement('option');
        option.value = product.id;
        option.textContent = product.name;
        productSelect.appendChild(option);
    }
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
        confirmCallback = null;
        dialog.close();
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
        const deleteBtn = event.target.closest(".delete-btn");
        const processBtn = event.target.closest(".process-btn");

        if (deleteBtn) {
            const orderId = deleteBtn.dataset.id;
            confirmAction(() => deleteOrderItem(orderId),
                "Are you sure you want to delete this order?"
            );
            return;
        }

        if (processBtn) {
            const orderId = processBtn.dataset.id;
            confirmAction(() => processOrderItem(orderId),
                "Are you sure you want to process this order?"
            );
            return;
        }
    });
}

function deleteOrderItem(orderId) {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API_URL}/${ORDERS_URL}/orders-delete.php?id=` + orderId, true);
    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            const data = JSON.parse(xhr.responseText);
            if (data.success == false) {
                showMessage(data.error)
            }
            else {
                searchOrders();
            }
        }
    };
    xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
    xhr.send();
}

function processOrderItem(orderId) {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API_URL}/${ORDERS_URL}/orders-update.php?id=` + orderId, true);
    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            const data = JSON.parse(xhr.responseText);
            if (data.success == false) {
                showMessage(data.error)
            }
            else {
                searchOrders();
            }
        }
    };
    xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
    xhr.send();
}