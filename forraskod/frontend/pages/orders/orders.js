import { API_URL, ORDERS_URL } from "../../shared/api.js";
import { showMessage } from "../../shared/message_window.js";
import { getUsersHelper, getProductsHelper } from "../../shared/helper.js";

export function init() {
    searchOrders();
}


"use strict";

const statusSelect = document.getElementById('status');
const userSelect = document.getElementById('user');
const productSelect = document.getElementById('product');
const table = document.getElementById("orders-table");
const message = document.getElementById("no-data");
const tbody = document.getElementById("table-body");


let inputData;
let users;
let products;

document.addEventListener("DOMContentLoaded", async () => {

    userSelect.addEventListener("change", searchOrders);
    productSelect.addEventListener("change", searchOrders);
    statusSelect.addEventListener("change", searchOrders);

    initConfirmDialog();
    tableEventListeners();

    searchOrders();
    await loadProducts();
    await loadUsers();
});

function searchOrders() {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API_URL}/${ORDERS_URL}/orders-get.php`, true);
    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            const data = JSON.parse(xhr.responseText);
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
        message.style.display = "flex";
        return;
    }

    table.style.display = "table";
    message.style.display = "none";
    tbody.innerHTML = "";
    for (const line of inputData) {
        const row = document.createElement("tr");
        const userName = line.user_name ?? "-";
        const email = line.email ?? "-";
        const productName = line.product_name ?? "-";
        const processedAt = line.processed_at ?? "-";
        const processedBy = line.processed_by_name ?? "-";

        let processed = '';
        if (line.processed === 1) {
            processed = 'Feldolgozva';
        }
        else {
            processed = 'Elérhető';
        }


        row.dataset.id = line.id;
        row.innerHTML = `
        <td>${userName}</td>
        <td>${email}</td>
        <td>${productName}</td>
        <td>${line.quantity}</td>
        <td>${line.total_price} HUF</td>
        <td>${line.date}</td>
        <td>${processed}</td>
        <td>${processedAt}</td>
        <td>${processedBy}</td>
        <td>
            <button class="delete-btn" data-id="${line.id}">
                Törlés
            </button>
            <button class="process-btn" data-id="${line.id}">
                Feldolgozás
            </button>
        </td>
        `;
        tbody.appendChild(row);
    }
}

async function loadProducts() {
    products = await getProductsHelper();
    const productSelect = document.getElementById("product");
    productSelect.innerHTML = '<option value="">-- Válassz terméket --</option>';
    products.forEach(product => {
        const option = document.createElement("option");
        option.value = product.id;
        option.textContent = product.name;
        productSelect.appendChild(option);
    });
}
async function loadUsers() {
    users = await getUsersHelper();
    const userSelect = document.getElementById("user");
    userSelect.innerHTML = '<option value="">-- Válassz felhasználót --</option>';
    users.forEach(user => {
        const option = document.createElement("option");
        option.value = user.id;
        option.textContent = user.name;
        option.textContent = user.email;
        userSelect.appendChild(option);
    });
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
                "Biztosan törölni szeretnéd ezt a rendelést?"
            );
            return;
        }

        if (processBtn) {
            const orderId = processBtn.dataset.id;
            confirmAction(() => processOrderItem(orderId),
                "Biztosan szeretnéd feldolgozni ezt a rendelést?"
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