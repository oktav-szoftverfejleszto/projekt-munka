<?php

require_once "../shared/database_connection.php";
require_once "../shared/admin_authorization.php";

$name = $_POST["name"]; // sent in POST body
$email = $_POST["email"]; // sent in POST body
$user_level = $_POST["user_level"]; // sent in POST body
$pw = $_POST["password"];

$sql = "insert into users (name, email, user_level,pw_show, pw_hash) values (?, ?, ?,?, sha2(?, 256));";

$stmt = $conn->prepare($sql);

$stmt->bind_param("sssss", $name, $email, $user_level, $pw, $pw);

if ($stmt->execute()) {
    echo json_encode([
        "success" => true,
        "affected" => $stmt->affected_rows
    ]);
} else {
    echo json_encode([
        "success" => false,
        "error" => $stmt->error
    ]);
}
