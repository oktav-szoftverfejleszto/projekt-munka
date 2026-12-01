import { API_URL, PRODUCTS_URL, CART_URL } from "../../shared/api.js";
import { getUserDataHelper } from "../../shared/helper.js"
import { showMessage } from "../../shared/message_window.js";
import { showToast } from "../../shared/toast_message.js";

"use strict";

export function init() {
    searchProducts();
}

let data;
let imgSource;
const imgBasePath = "../../../forraskod/assets/products/"


document.addEventListener("DOMContentLoaded", () => {
    const name = document.getElementById("name");
    const short_description = document.getElementById("short_description");
    const cooling_capacity = document.getElementById("cooling_capacity");

    name.addEventListener("input", searchProducts);
    short_description.addEventListener("input", searchProducts);
    cooling_capacity.addEventListener("input", searchProducts);

    document.getElementById("editForm").addEventListener("submit", saveEditProduct);
    document.getElementById("createForm").addEventListener("submit", saveCreateProduct);
    document.getElementById("cancelEditBtn").addEventListener("click", () => {
        document.getElementById("editDialog").close();
    });
    document;

    document.getElementById("cancelCreateBtn").addEventListener("click", () => {
        document.getElementById("createDialog").close();
    });

    init();
    initTableEvents();
    initDetailDialog();
    initConfirmDialog();
});

function searchProducts() {
    const name = document.getElementById('name').value;
    const short_description = document.getElementById('short_description').value;
    const cooling_capacity = document.getElementById('cooling_capacity').value;
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API_URL}/${PRODUCTS_URL}/products-get.php`, true);
    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            data = JSON.parse(xhr.responseText);
            showTable(data);
        }
    };
    xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
    const params = `name=${encodeURIComponent(name)}&short_description=${encodeURIComponent(short_description)}&cooling_capacity=${encodeURIComponent(cooling_capacity)}`;
    xhr.send(params);
}

async function showTable(inputData) {
    const table = document.getElementById("products-table");
    const message = document.getElementById("no-data");
    const tbody = document.getElementById("table-body");
    const user = await getUserDataHelper();

    if (!user) return;

    const userLevel = user.user.user_level || 0;


    if (inputData.length === 0) {
        table.style.display = "none";
        message.style.display = "flex";
        return;
    }

    if (userLevel == 2) {
        document.getElementById("admin-buttons").innerHTML = `
            <button class="create-btn" id="createBtn">
                Termék Létrehozása
            </button>
        `;

        document.getElementById("createBtn").addEventListener("click", () => {
            showCreateDialog();
        });
    }

    table.style.display = "table";
    message.style.display = "none";
    tbody.innerHTML = "";
    for (const line of inputData) {
        // console.log("line:", line);
        const power = line.cooling_capacity / 1000
        const bruttoprice = Math.round(line.net_price * 1.27)
        const row = document.createElement("tr");
        row.dataset.id = line.id;
        row.innerHTML = `
            <td>${line.name}</td>
            <td>${line.short_description}</td>
            <td>${power} kW</td>
            <td class="currency">${line.net_price} (Br.:${bruttoprice}) Ft</td>
            <td>
                ${userLevel == 2 ? `
                    <button class="edit-btn" data-id="${line.id}">Szerkesztés</button>
                    <button class="delete-btn" data-id="${line.id}">Törlés</button>
                ` : ""}
                    <button class="detail-btn" data-id="${line.id}">Részletek</button>

                ${userLevel == 1 ? `
                    <button class="addtocart-btn" data-id="${line.id}">Kosárba</button>
                ` : ""}
            </td>
        `;
        tbody.appendChild(row);
    }
}


function initTableEvents() {
    const tbody = document.getElementById("table-body");

    tbody.addEventListener("click", function (event) {
        const target = event.target;
        const row = target.closest("tr");
        if (!row)
            return;
        const id = Number(row.dataset.id);
        const deleteBtn = event.target.closest(".delete-btn");
        const editBtn = event.target.closest(".edit-btn");
        const addToCartBtn = event.target.closest(".addtocart-btn");
        const detailBtn = event.target.closest(".detail-btn");

        if (deleteBtn) {
            confirmAction(() => deleteProduct(id),
                "Biztosan törölni szeretnéd ezt a terméket?"
            );
            return;
        }


        if (editBtn) {
            getProductById(id);
        }
        if (addToCartBtn) {
            addToCart(id);
        }
        if (detailBtn) {
            const details = data.find(item => item.id == id);
            imgSource = imgBasePath + details.picpath
            document.getElementById("detailImage").src = imgSource;
            window.showDetail(details.name, details.long_description);
        }
    });
}


function getProductById(id) {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API_URL}/${PRODUCTS_URL}/products-getbyid.php?id=` + id, true);
    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            const data = JSON.parse(xhr.responseText);
            const dialog = document.getElementById("editDialog");
            dialog.dataset.id = id.toString();
            const editName = document.getElementById('editName');
            const editShortDescription = document.getElementById('editShortDescription');
            const editLongDescription = document.getElementById('editLongDescription');
            const editCoolingCapacity = document.getElementById('editCoolingCapacity');
            const editNetPrice = document.getElementById('editNetPrice');
            const editPicpath = document.getElementById('editPicpath');
            editName.value = data.name;
            editShortDescription.value = data.short_description;
            editLongDescription.value = data.long_description;
            editCoolingCapacity.value = data.cooling_capacity;
            editNetPrice.value = data.net_price;
            editPicpath.value = data.picpath;
            dialog.showModal();
        }
    };
    xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
    xhr.send();
}


function deleteProduct(id) {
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
    const short_description = document.getElementById("editShortDescription").value;
    const long_description = document.getElementById("editLongDescription").value;
    const cooling_capacity = document.getElementById("editCoolingCapacity").value;
    const net_price = document.getElementById("editNetPrice").value;
    const picpath = document.getElementById("editPicpath").value;

    if (net_price < 0) {
        showMessage("A megadott ár nem lehet negatív!");
        dialog.close();
        return;
    }

    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API_URL}/${PRODUCTS_URL}/products-update.php?id=` + id, true);
    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            searchProducts(); // Refresh the table after deletion
        }
    };
    xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
    const params = [
        `name=${encodeURIComponent(name)}`,
        `short_description=${encodeURIComponent(short_description)}`,
        `long_description=${encodeURIComponent(long_description)}`,
        `cooling_capacity=${encodeURIComponent(cooling_capacity)}`,
        `net_price=${encodeURIComponent(net_price)}`,
        `&picpath=${encodeURIComponent(picpath)}`
    ].join("&");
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
    const short_description = document.getElementById("createShortDescription").value;
    const long_description = document.getElementById("createLongDescription").value;
    const cooling_capacity = document.getElementById("createCoolingCapacity").value;
    const net_price = document.getElementById("createNetPrice").value;
    const picpath = document.getElementById("createPicpath").value;

    if (net_price < 0) {
        showMessage("A megadott ár nem lehet negatív!");
        dialog.close();
        return;
    }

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
    const params = [
        `name=${encodeURIComponent(name)}`,
        `short_description=${encodeURIComponent(short_description)}`,
        `long_description=${encodeURIComponent(long_description)}`,
        `cooling_capacity=${encodeURIComponent(cooling_capacity)}`,
        `net_price=${encodeURIComponent(net_price)}`,
        `picpath=${encodeURIComponent(picpath)}`
    ].join("&");
    xhr.send(params);
}


function addToCart(id) {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API_URL}/${CART_URL}/cart-increase.php`, true);
    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            console.log(`Product with ID: ${id} added to cart`);
            showToast("Termék hozzáadva a kosárhoz", "success")
            window.dispatchEvent(new Event("cartUpdated"));
        }
    };
    xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
    const params = `product_id=${encodeURIComponent(id)}`;
    xhr.send(params);
}


function initDetailDialog() {
    const dialog = document.getElementById("detailDialog");
    const closeBtn = document.getElementById("closeDetail");
    const titleElement = document.getElementById("detailTitle")
    const messageElement = document.getElementById("detailMessage");

    window.showDetail = function (title, message) {
        titleElement.textContent = title;
        messageElement.textContent = message;
        dialog.showModal();
    };

    closeBtn.addEventListener("click", () => {
        dialog.close();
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

