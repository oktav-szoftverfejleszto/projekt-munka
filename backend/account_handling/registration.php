<?php
require_once "../shared/database_connection.php";

$email = $_POST["email"];
$name = $_POST["name"];
$pw = $_POST["password"];

$isError = false;

if (strlen($email) <= 4) {
    $isError = true;
}

if (strlen($pw) <= 4) {
    $isError = true;
}

if (strlen($name) == 0) {
    $isError = true;
}

if ($isError) {
    echo "Registration failed";
    exit();
}

$stmt = $conn->prepare("insert into users (email, name, pw_show, pw_hash) VALUES (?, ?, ?, sha2(?, 256));");
$stmt->bind_param("ssss", $email, $name, $pw, $pw);
$registrationSuccessful = $stmt->execute();

$stmt->close();
$conn->close();

if ($registrationSuccessful) {
    header("Location: ../../frontend/login/login.html");
    exit();
}

// otherwise show an error
echo "Registration failed";
