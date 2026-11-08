import { API_URL, PRODUCTS_URL, CART_URL } from "../../shared/api.js";
import { getUserDataHelper } from "../../shared/helper.js"

"use strict";

export function init() {
    searchProducts();
}

function searchProducts() {
    const name = document.getElementById('name').value;
    const description = document.getElementById('description').value;
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API_URL}/${PRODUCTS_URL}/products-get.php`, true);
    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            const data = JSON.parse(xhr.responseText);
            showTable(data);
        }
    };
    xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
    const params = `name=${encodeURIComponent(name)}&description=${encodeURIComponent(description)}`;
    xhr.send(params);
}

async function showTable(inputData) {
    const table = document.getElementById("products-table");
    const message = document.getElementById("no-data");
    const tbody = document.getElementById("table-body");
    const user = await getUserDataHelper()
    console.log("user:", user)
    const userLevel = user.user.user_level


    if (inputData.length === 0) {
        table.style.display = "none";
        message.style.display = "block";
        return;
    }



    table.style.display = "table";
    message.style.display = "none";
    tbody.innerHTML = "";
    for (const line of inputData) {
        const row = document.createElement("tr");
        row.dataset.id = line.id;
        row.innerHTML = `
            <td>${line.name}</td>
            <td>${line.description}</td>
            <td>${line.picpath}</td>
            <td>
                ${userLevel == 2 ? `
                    <button class="edit-btn" data-id="${line.id}">Edit</button>
                    <button class="delete-btn" data-id="${line.id}">Delete</button>
                ` : ""}
                <button class="addtocart-btn" data-id="${line.id}">
                    Add to Cart
                </button>
            </td>
        `;
        tbody.appendChild(row);
    }
}


document.addEventListener("DOMContentLoaded", () => {
    const name = document.getElementById("name");
    const description = document.getElementById("description");

    name.addEventListener("input", searchProducts);
    description.addEventListener("input", searchProducts);

    document.getElementById("editForm").addEventListener("submit", saveEditProduct);
    document.getElementById("createForm").addEventListener("submit", saveCreateProduct);
    document.getElementById("cancelEditBtn").addEventListener("click", () => {
        document.getElementById("editDialog").close();
    });
    document;

    document.getElementById("cancelCreateBtn").addEventListener("click", () => {
        document.getElementById("createDialog").close();
    });
    document.getElementById("createBtn").addEventListener("click", () => {
        showCreateDialog();
    });
    searchProducts(); // load all products immediately
    initTableEvents();
});


function initTableEvents() {
    const tbody = document.getElementById("table-body");
    tbody.addEventListener("click", function (event) {
        const target = event.target;
        // Find the row that contains the clicked button
        const row = target.closest("tr");
        if (!row)
            return;
        // Get the hidden ID from the row
        const id = Number(row.dataset.id);
        if (target.classList.contains("delete-btn")) {
            deleteProduct(id);
        }
        if (target.classList.contains("edit-btn")) {
            getProductById(id);
        }
        if (target.classList.contains("addtocart-btn")) {
            addToCart(id);
        }
    });
}


function getProductById(id) {
    console.log(`Edit product with ID: ${id}`);
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API_URL}/${PRODUCTS_URL}/products-getbyid.php?id=` + id, true);
    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            const data = JSON.parse(xhr.responseText);
            console.log("edit data:", data);
            const dialog = document.getElementById("editDialog");
            dialog.dataset.id = id.toString();
            const editName = document.getElementById('editName');
            const editDescription = document.getElementById('editDescription');
            const editPicpath = document.getElementById('editPicpath');
            editName.value = data.name;
            editDescription.value = data.description;
            editPicpath.value = data.picpath;
            dialog.showModal();
        }
    };
    xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
    xhr.send();
}


function deleteProduct(id) {
    console.log(`Delete product with ID: ${id}`);
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API_URL}/${PRODUCTS_URL}/products-delete.php?id=` + id, true);
    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            searchProducts(); // Refresh the table after deletion
        }
    };
    xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
    xhr.send();
}


function saveEditProduct(event) {
    event.preventDefault(); // 
    const dialog = document.getElementById("editDialog");
    const id = Number(dialog.dataset.id);
    const name = document.getElementById("editName").value;
    const description = document.getElementById("editDescription").value;
    const picpath = document.getElementById("editPicpath").value;
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API_URL}/${PRODUCTS_URL}/products-update.php?id=` + id, true);
    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            searchProducts(); // Refresh the table after deletion
        }
    };
    xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
    const params = `name=${encodeURIComponent(name)}&description=${encodeURIComponent(description)}&picpath=${encodeURIComponent(picpath)}`;
    xhr.send(params);
    dialog.close();
}


function showCreateDialog() {
    const dialog = document.getElementById("createDialog");
    dialog.showModal();
}


function saveCreateProduct(event) {
    event.preventDefault(); // Prevent the form from submitting normally
    const dialog = document.getElementById("createDialog");
    const name = document.getElementById("createName").value;
    const description = document.getElementById("createDescription").value;
    const picpath = document.getElementById("createPicpath").value;
    console.log(`Create product: ${name}, ${description}, ${picpath}`);
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API_URL}/${PRODUCTS_URL}/products-create.php`, true);
    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            document.getElementById("createForm").reset();
            searchProducts();
            dialog.close();
        }
    };
    xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
    const params = `name=${encodeURIComponent(name)}&description=${encodeURIComponent(description)}&picpath=${encodeURIComponent(picpath)}`;
    xhr.send(params);
}

function addToCart(id) {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API_URL}/${CART_URL}/cart-add.php?id=` + id, true);
    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            console.log(`Product with ID: ${id} added to cart`);
        }
    };
    xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
    const params = `product_id=${encodeURIComponent(id)}`;
    xhr.send(params);
}
