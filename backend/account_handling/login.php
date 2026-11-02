<?php
require_once "../shared/database_connection.php";

session_start();

header("Content-Type: application/json; charset=utf-8");

$email = $_POST["email"];
$pw = $_POST["password"];

$stmt = $conn->prepare("select id, name, email, user_level from users where email=? and pw_hash=sha2(?,256);");

$stmt->bind_param("ss", $email, $pw);

$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 0) {
    echo json_encode([
        "success" => false,
        "message" => "Invalid email or password!"
    ]);
    // exit();
} else {
    $row = $result->fetch_assoc();

    $_SESSION["user"] = [
        "id" => $row["id"],
        "name" => $row["name"],
        "email" => $row["email"],
        "user_level" => $row["user_level"]
    ];
    echo json_encode(["success" => true]);
    exit();
}
