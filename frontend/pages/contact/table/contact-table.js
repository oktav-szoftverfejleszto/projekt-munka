import { API_URL, CONTACTS_URL, USERS_URL, PRODUCTS_URL } from "../../../shared/api.js";

"use strict";

const topic = document.getElementById('topic');
const userSelect = document.getElementById('user');
const productSelect = document.getElementById('product');

let users = [];
let products = [];

export function init() {
    searchContacts();
}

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
    console.log("showTable called");
    let inputData = data;

    const table = document.getElementById("contacts-table");
    const message = document.getElementById("no-data");
    const tbody = document.getElementById("table-body");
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
            <td>
                <button class="edit-btn" data-id="${line.id}">
                    Detail
                </button>
                <button class="delete-btn" data-id="${line.id}">
                    Done
                </button>
            </td>
        `;
        tbody.appendChild(row);
    }
}

async function getUsers() {
    console.log("getUsers called");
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
    console.log("getProducts called");
    const response = await fetch(`${API_URL}/${PRODUCTS_URL}/products-get.php`);
    products = await response.json();
    for (const product of products) {
        const option = document.createElement('option');
        option.value = product.id;
        option.textContent = product.name;
        productSelect.appendChild(option);
    }
}

document.addEventListener("DOMContentLoaded", async () => {

    userSelect.addEventListener("change", searchContacts);
    productSelect.addEventListener("change", searchContacts);
    topic.addEventListener("input", searchContacts);

    // document.getElementById("editForm").addEventListener("submit", saveEditProduct);
    // document.getElementById("cancelEditBtn").addEventListener("click", () => {
    //     document.getElementById("editDialog").close();
    // });
    // document;

    await getUsers();
    await getProducts();
    searchContacts();
});
