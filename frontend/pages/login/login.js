import { showMessage } from "../../shared/message_window.js";
const params = new URLSearchParams(window.location.search);
const error = params.get("error");
if (error) {
    showMessage(error);
}
