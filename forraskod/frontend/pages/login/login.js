import { API_URL, LOGIN_URL } from "../../shared/api.js";
import { showMessage } from "../../shared/message_window.js";

const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

loginForm.addEventListener('submit', function (event) {
    console.log("event?")
    event.preventDefault();
    if (validateForm()) {
        login();
    }
});

function validateForm() {
    let error = '';

    if (emailInput.value === '') {
        error += 'Email cím megadása kötelező.\n';
    }
    if (!emailInput.value.includes('@') || !emailInput.value.includes('.')) {
        error += 'Valós email cím szükséges!\n';
    }
    if (passwordInput.value === '') {
        error += 'Jelszó megadása kötelező.\n';
    }

    if (error == "")
        return true;
    else {
        showMessage(error);
        return false;
    }
}

function login() {
    console.log("login?")
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API_URL}/${LOGIN_URL}/login.php`, true);
    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            const result = JSON.parse(xhr.responseText);
            if (result.success) {
                window.location.href = "/forraskod/frontend/index.php?page=products";
            } else {
                showMessage(result.message || "Login failed");
            }
        }
    };
    xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
    const params = `email=${encodeURIComponent(emailInput.value)}&password=${encodeURIComponent(passwordInput.value)}`;
    xhr.send(params);
}