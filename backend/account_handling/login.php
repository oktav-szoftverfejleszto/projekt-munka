<?php
require_once "../shared/database_connection.php";

session_start();

$email = $_POST["email"];
$pw = $_POST["pw"];

$stmt = $conn->prepare("select * from users where email=? and pw_hash=sha2(?,256);");

$stmt->bind_param("ss", $email, $pw);

$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 0) {

    header("Location: login.html?error=Invalid email or password");
    exit();
} else {
    $row = $result->fetch_assoc();
    $_SESSION["email"] = $row["email"];
    header("location: ../../frontend/products/products.html");
    exit();
}
