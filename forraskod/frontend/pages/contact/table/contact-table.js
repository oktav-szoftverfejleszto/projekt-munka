import { API_URL, CONTACTS_URL } from "../../../shared/api.js";
import { getUsersHelper, getProductsHelper } from "../../../shared/helper.js";

"use strict";

const topic = document.getElementById('topic');
const userSelect = document.getElementById('user');
const productSelect = document.getElementById('product');
const topicSelect = document.getElementById('topic');
const table = document.getElementById("contacts-table");
const message = document.getElementById("no-data");
const tbody = document.getElementById("table-body");

let inputData;
let users;
let products;

export function init() {
    searchContacts();
}

document.addEventListener("DOMContentLoaded", async () => {

    userSelect.addEventListener("change", searchContacts);
    productSelect.addEventListener("change", searchContacts);
    topicSelect.addEventListener("change", searchContacts);

    initConfirmDialog();
    initDetailDialog();
    tableEventListeners();

    searchContacts();
    await loadProducts();
    await loadUsers();
});

function searchContacts() {

    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API_URL}/${CONTACTS_URL}/contacts-get.php`, true);
    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            const data = JSON.parse(xhr.responseText);
            showTable(data);
        }
    };
    xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
    const params = [
        `user_id=${encodeURIComponent(userSelect.value)}`,
        `product_id=${encodeURIComponent(productSelect.value)}`,
        `topic=${encodeURIComponent(topicSelect.value)}`
    ].join("&");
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
        const email = line.user_email ?? "-";
        const productName = line.product_name ?? "-";
        const handledAt = line.handled_at ?? "-";
        row.dataset.id = line.id;
        row.innerHTML = `
        <td>${userName}</td>
        <td>${email}</td>
        <td>${line.topic}</td>
        <td>${productName}</td>
        <td>${handledAt}</td>
        <td>
            <button class="detail-btn" data-id="${line.id}">
                Részletek
            </button>
            <button class="mark-btn" data-id="${line.id}">
                Megjelölés            
            </button>
        </td>
        `;
        tbody.appendChild(row);
    }
}


async function loadProducts() {
    products = await getProductsHelper();
    console.log("products:", products)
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
    console.log("users:", users)
    const userSelect = document.getElementById("user");
    userSelect.innerHTML = '<option value="">-- Válassz felhasználót --</option>';
    users.forEach(user => {
        const option = document.createElement("option");
        option.value = user.id;
        option.textContent = user.name;
        userSelect.appendChild(option);
    });
}

function initConfirmDialog() {
    const dialog = document.getElementById("confirmDialog");
    const cancelBtn = document.getElementById("cancelConfirm");
    const confirmBtn = document.getElementById("confirmAction");

    let confirmCallback = null;

    window.confirmAction = function (callback) {
        confirmCallback = callback;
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

function initDetailDialog() {
    const dialog = document.getElementById("detailDialog");
    const closeBtn = document.getElementById("closeDetail");
    const messageElement = document.getElementById("detailMessage");


    window.showDetail = function (message) {
        messageElement.textContent = message;
        dialog.showModal();
    };

    closeBtn.addEventListener("click", () => {
        dialog.close();
    });
}

function tableEventListeners() {
    tbody.addEventListener("click", (event) => {
        const markBtn = event.target.closest(".mark-btn");
        const detailBtn = event.target.closest(".detail-btn");


        if (markBtn) {
            const markId = markBtn.dataset.id;
            window.confirmAction(() => {
                markAsHandled(markId);
            });
            return;
        }
        if (detailBtn) {
            const id = detailBtn.dataset.id;
            const contact = inputData.find(item => item.id == id);
            window.showDetail(contact.message);
        }

    });
}

function markAsHandled(id) {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API_URL}/${CONTACTS_URL}/contacts-delete.php?id=` + id, true);
    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            searchContacts(); // Refresh the table after deletion
        }
    };
    xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
    xhr.send();
}
