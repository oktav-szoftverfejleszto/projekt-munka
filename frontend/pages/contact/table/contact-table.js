import { API_URL, CONTACTS_URL, USERS_URL, PRODUCTS_URL } from "../../../shared/api.js";
import { getProductsHelper } from "../../../shared/helper.js";

"use strict";

const topic = document.getElementById('topic');
const userSelect = document.getElementById('user');
const productSelect = document.getElementById('product');
const table = document.getElementById("contacts-table");
const message = document.getElementById("no-data");
const tbody = document.getElementById("table-body");

let users = [];
let products = [];
let inputData;

export function init() {
    searchContacts();
}

document.addEventListener("DOMContentLoaded", async () => {

    userSelect.addEventListener("change", searchContacts);
    productSelect.addEventListener("change", searchContacts);
    topic.addEventListener("input", searchContacts);

    initConfirmDialog();
    initDetailDialog();
    tableEventListeners();

    await getUsers();
    await getProducts();
    searchContacts();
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
    const params = `user_id=${encodeURIComponent(userSelect.value)}&product_id=${encodeURIComponent(productSelect.value)}&topic=${encodeURIComponent(topic.value)}`;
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
        <td>${line.topic}</td>
        <td>${line.product_name}</td>
        <td>${line.handled_at}</td>
        <td>
            <button class="detail-btn" data-id="${line.id}">
                Detail
            </button>
            <button class="mark-btn" data-id="${line.id}">
                Mark
            </button>
        </td>
        `;
        tbody.appendChild(row);
    }
}

async function getUsers() {
    const response = await fetch(`${API_URL}/${USERS_URL}/users-get.php`);
    users = await response.json();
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
