
import { API_URL, CONTACTS_URL } from "../../../shared/api.js";
import { getUserDataHelper, getProductsHelper } from "../../../shared/helper.js";
import { showMessage } from "../../../shared/message_window.js";

"use strict";

const topicSelect = document.getElementById('topic');
const productSelect = document.getElementById('product');

let name = document.getElementById('name');
let email = document.getElementById('email');
let topic = document.getElementById('topic');
let product = document.getElementById('product');
let message = document.getElementById('message');


document.addEventListener("DOMContentLoaded", async () => {
    await loadProducts();
    await loadUserData();
});

async function loadProducts() {
    const products = await getProductsHelper();
    for (const product of products) {
        const option = document.createElement('option');
        option.value = product.id;
        option.textContent = product.name;
        productSelect.appendChild(option);
    }
}

async function loadUserData() {
    const response = await getUserDataHelper();

    if (!response) return;

    if (response.logged_in) {
        name.value = response.user.name || "";
        email.value = response.user.email || "";
    }
}

topicSelect.addEventListener('change', () => {
    if (topicSelect.value === 'product') {
        productContainer.hidden = false;
        product.disabled = false;
    }
    else {
        productContainer.hidden = true;
        product.disabled = true;
    }
});

contactForm.addEventListener('submit', function (event) {
    event.preventDefault();

    if (!validateForm()) {
        return;
    }

    postContactMessage();
});

function validateForm() {
    let error = '';

    if (name.value === '') {
        error += 'Név megadása kötelező.\n';
    }
    if (email.value === '') {
        error += 'Email megadása kötelező.\n';
    }
    if (!email.value.includes('@') || !email.value.includes('.')) {
        error += 'Valós email cím szükséges.\n';
    }
    if (topic.value === '') {
        error += 'Téma megadása kötelező.\n';
    }
    if (topic.value === 'product' && product.value === '') {
        error += 'Termék megadása kötelező.\n';
    }
    if (message.value === '') {
        error += 'Üzenet megadása kötelező.\n';
    }

    if (error == "")
        return true;
    else {
        showMessage(error);
        return false;
    }
}

function postContactMessage() {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API_URL}/${CONTACTS_URL}/contacts-create.php`, true);
    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            const result = JSON.parse(xhr.responseText);
            if (result.success) {
                showMessage("Thank you for your message! We will get back to you soon.");
                document.getElementById('contactForm').reset();
                topicSelect.dispatchEvent(new Event('change'));
            } else {
                showMessage(result.message || "Message failed");
            }
        }
    };
    xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
    const params = [
        `name=${encodeURIComponent(name.value)}`,
        `email=${encodeURIComponent(email.value)}`,
        `topic=${encodeURIComponent(topic.value)}`,
        `product=${encodeURIComponent(product.value)}`,
        `message=${encodeURIComponent(message.value)}`
    ].join("&");
    xhr.send(params);
}