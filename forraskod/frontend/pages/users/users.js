import { API_URL, USERS_URL } from "../../shared/api.js";


"use strict";

export function init() {
    searchUsers();
}


function searchUsers() {
    const email = document.getElementById('email').value;
    const name = document.getElementById('name').value;
    const userLevel = parseInt(document.getElementById('userLevel').value) || 0;
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API_URL}/${USERS_URL}/users-get.php`, true);
    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            const data = JSON.parse(xhr.responseText);
            showTable(data);
        }
    };
    xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
    const params = [
        `email=${encodeURIComponent(email)}`,
        `name=${encodeURIComponent(name)}`,
        `user_level=${encodeURIComponent(userLevel)}`
    ].join("&");
    xhr.send(params);
}


function showTable(inputData) {
    const table = document.getElementById("users-table");
    const message = document.getElementById("no-data");
    const tbody = document.getElementById("table-body");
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
        row.dataset.id = line.id;
        row.innerHTML = `
            <td>${line.name}</td>
            <td>${line.email}</td>
            <td>${line.user_level}</td>
            <td>
                <button class="edit-btn" data-id="${line.id}">
                    Szerkesztés
                </button>
                <button class="delete-btn" data-id="${line.id}">
                    Törlés
                </button>
            </td>
        `;
        tbody.appendChild(row);
    }
}


document.addEventListener("DOMContentLoaded", () => {
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const userLevel = document.getElementById("userLevel");

    name.addEventListener("input", searchUsers);
    email.addEventListener("input", searchUsers);
    userLevel.addEventListener("input", searchUsers);

    document.getElementById("editForm").addEventListener("submit", saveEditUser);
    document.getElementById("createForm").addEventListener("submit", saveCreateUser);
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
    searchUsers(); // load all users immediately
    initTableEvents();
    initConfirmDialog();
});


function initTableEvents() {
    const tbody = document.getElementById("table-body");
    tbody.addEventListener("click", function (event) {
        const target = event.target;
        const row = target.closest("tr");
        if (!row)
            return;
        const id = Number(row.dataset.id);

        const deleteBtn = event.target.closest(".delete-btn");

        if (deleteBtn) {
            confirmAction(() => deleteUser(id),
                "Biztosan törölni szeretnéd ezt a felhasználót?"
            );
            return;
        }

        if (target.classList.contains("edit-btn")) {
            getUserById(id);
        }
    });
}


function getUserById(id) {
    console.log(`Edit user with ID: ${id}`);
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API_URL}/${USERS_URL}/users-getbyid.php?id=` + id, true);
    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            const data = JSON.parse(xhr.responseText);
            console.log("edit data:", data);
            const dialog = document.getElementById("editDialog");
            dialog.dataset.id = id.toString();
            const editName = document.getElementById('editName');
            const editEmail = document.getElementById('editEmail');
            const editUserLevel = document.getElementById('editUserLevel');
            editName.value = data.name;
            editEmail.value = data.email;
            editUserLevel.value = data.user_level;
            dialog.showModal();
        }
    };
    xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
    xhr.send();
}


function deleteUser(id) {
    console.log(`Delete user with ID: ${id}`);
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API_URL}/${USERS_URL}/users-delete.php?id=` + id, true);
    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            searchUsers(); // Refresh the table after deletion
        }
    };
    xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
    xhr.send();
}


function saveEditUser(event) {
    event.preventDefault(); // 
    const dialog = document.getElementById("editDialog");
    const id = Number(dialog.dataset.id);
    const email = document.getElementById("editEmail").value;
    const name = document.getElementById("editName").value;
    const userLevel = document.getElementById("editUserLevel").value;
    const password = document.getElementById("editUserPassword").value;
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API_URL}/${USERS_URL}/users-update.php?id=` + id, true);
    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            searchUsers(); // Refresh the table after deletion
        }
    };
    xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
    const params = [
        `name=${encodeURIComponent(name)}`,
        `email=${encodeURIComponent(email)}`,
        `user_level=${encodeURIComponent(userLevel)}`,
        `password=${encodeURIComponent(password)}`
    ].join("&");
    xhr.send(params);
    dialog.close();
}


function showCreateDialog() {
    const dialog = document.getElementById("createDialog");
    dialog.showModal();
}


function saveCreateUser(event) {
    event.preventDefault(); // Prevent the form from submitting normally
    const dialog = document.getElementById("createDialog");
    const name = document.getElementById("createName").value;
    const email = document.getElementById("createEmail").value;
    const userLevel = document.getElementById("createUserLevel").value;
    const password = document.getElementById("createUserPassword").value;
    // Here you would typically send the data to your server
    console.log(`Create user: ${name}, ${email}, ${userLevel}`);
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API_URL}/${USERS_URL}/users-create.php`, true);
    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            document.getElementById("createForm").reset();
            searchUsers();
            dialog.close();
        }
    };
    xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
    const params = [
        `name=${encodeURIComponent(name)}`,
        `email=${encodeURIComponent(email)}`,
        `user_level=${encodeURIComponent(userLevel)}`,
        `password=${encodeURIComponent(password)}`
    ].join("&");
    xhr.send(params);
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
