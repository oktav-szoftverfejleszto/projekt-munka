function checkRegistration() {
    const email = document.getElementById("email");
    const name = document.getElementById("name");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");

    let errorMessage = "";
    const minPasswordLength = 4;

    if (email.value.trim() === "") {
        errorMessage += "Email is required.\n";
    }
    if (!email.value.includes('@') || !email.value.includes('.')) {
        errorMessage += "Invalid email format.\n";
    }

    if (name.value.trim() === "") {
        errorMessage += "Name is required.\n";
    }

    if (password.value.length < minPasswordLength) {
        errorMessage += `Password must be at least ${minPasswordLength} characters long.\n`;
    }
    if (password.value !== confirmPassword.value) {
        errorMessage += "Passwords do not match.\n";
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
