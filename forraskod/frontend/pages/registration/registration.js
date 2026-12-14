import { showMessage } from "../../shared/message_window.js";

function checkRegistration() {
    const email = document.getElementById("email");
    const name = document.getElementById("name");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");

    let errorMessage = "";
    const minPasswordLength = 4;

    if (email.value.trim() === "") {
        errorMessage += "Email cím megadása kötelező.\n";
    }
    if (!email.value.includes('@') || !email.value.includes('.')) {
        errorMessage += "Valós email cím szükséges!\n";
    }

    if (name.value.trim() === "") {
        errorMessage += "Név megadása kötelező.\n";
    }

    if (password.value.length < minPasswordLength) {
        errorMessage += `A jelszónak legalább ${minPasswordLength} karakter hosszúnak kell lennie.\n`;
    }
    if (password.value !== confirmPassword.value) {
        errorMessage += "A jelszavak nem egyeznek.\n";
    }
    if (errorMessage == "")
        return true;
    else {
        showMessage(errorMessage);
        return false;
    }
}
const form = document.getElementById("registrationForm");
form.addEventListener("submit", (event) => {
    if (!checkRegistration()) {
        event.preventDefault();
    }
});
