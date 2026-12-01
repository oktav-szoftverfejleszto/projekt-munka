export function showMessage(message) {
    const messageWindow = document.getElementById("messageWindow");
    messageWindow.innerHTML = message;
    messageWindow.innerHTML += "<br><br>";
    messageWindow.innerHTML += '<input id="messageWindowCloseButton" type="button" value="Close">';
    const closeButton = document.getElementById("messageWindowCloseButton");
    closeButton.addEventListener("click", hideMessage);
    messageWindow.style.display = "block";
}
function hideMessage() {
    const messageWindow = document.getElementById("messageWindow");
    messageWindow.innerHTML = "";
    messageWindow.style.display = "none";
}
