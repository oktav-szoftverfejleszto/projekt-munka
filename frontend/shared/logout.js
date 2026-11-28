import { API_URL, LOGIN_URL } from "./api.js";

document.addEventListener("DOMContentLoaded", () => {
    const logoutBtn = document.getElementById("logoutBtn");
    if (!logoutBtn) return;
    logoutBtn.addEventListener("click", async (event) => {
        event.preventDefault();
        try {
            const response = await fetch(`${API_URL}/${LOGIN_URL}/logout.php`, { method: "POST" });
            const result = await response.json();
            if (result.success) {
                window.location.href = "?page=products";
            } else {
                console.error("Logout failed:", result.message);
            }
        } catch (error) {
            console.error("Logout error:", error);
        }
    });

});