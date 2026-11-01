<?php
require_once "../shared/database_connection.php";

$email = $_POST["email"];
$pw = $_POST["password"];

$stmt = $conn->prepare("insert into users (email, pw_show, pw_hash) VALUES (?, ?, sha2(?, 256));");
$stmt->bind_param("sss", $email, $pw, $pw);
$registrationSuccessful = $stmt->execute();

$stmt->close();
$conn->close();

if ($registrationSuccessful) {
    header("Location: ../../frontend/login/login.html");
    exit();
}

// otherwise show an error
echo "Registration failed";
