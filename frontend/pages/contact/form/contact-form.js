
import { API_URL, PRODUCTS_URL, USERS_URL, CONTACTS_URL } from "../../../shared/api.js";
import { showMessage } from "../../../shared/message_window.js";

"use strict";

const topicSelect = document.getElementById('topic');
const productSelect = document.getElementById('product');

let name = document.getElementById('name');
let email = document.getElementById('email');
let topic = document.getElementById('topic');
let product = document.getElementById('product');
let message = document.getElementById('message');


document.addEventListener("DOMContentLoaded", () => {
    loadProducts();
    loadUserData();
});

function loadProducts() {
    const name = '';
    const description = '';
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API_URL}/${PRODUCTS_URL}/products-get.php`, true);
    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            const products = JSON.parse(xhr.responseText);
            console.log("products:", products);
            for (const product of products) {
                const option = document.createElement('option');
                option.value = product.id;
                option.textContent = product.name;
                productSelect.appendChild(option);
            }
        }
    };
    xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
    const params = `name=${encodeURIComponent(name)}&description=${encodeURIComponent(description)}`;
    xhr.send(params);
}

function loadUserData() {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', `${API_URL}/${USERS_URL}/users-me.php`, true);
    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            const user = JSON.parse(xhr.responseText);
            console.log("user:", user);
            name.value = user.user.name;
            email.value = user.user.email;
        }
    };
    xhr.send();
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
    console.log("event:", event);

    if (!validateForm()) {
        event.preventDefault();
    }

    postContantMessage();
});

function validateForm() {

    let error = '';



    if (name === '') {
        error += 'Name is required.\n';
    }
    if (email === '') {
        error += 'Email is required.\n';
    }
    if (!email.includes('@') || !email.includes('.')) {
        error += 'Must be valid email address.\n';
    }
    if (topic === '') {
        error += 'Topic is required.\n';
    }
    if (topic === 'product' && product === '') {
        error += 'Product is required.\n';
    }
    if (message === '') {
        error += 'Message is required.\n';
    }

    if (error == "")
        return true;
    else {
        showMessage(error);
        return false;
    }
}

function postContantMessage() {

    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API_URL}/${CONTACTS_URL}/contacts-create.php`, true);
    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            const result = JSON.parse(xhr.responseText);
            if (result.success) {
                window.location.href = "/frontend/index.php?page=products";
                showMessage("Thank you for your message! We will get back to you soon.");
            } else {
                showMessage(result.message || "Message failed");
            }
        }
    };
    xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
    const params = `topic=${encodeURIComponent(topic.value)}&product=${encodeURIComponent(product.value)}&message=${encodeURIComponent(message.value)}`;
    xhr.send(params);

}