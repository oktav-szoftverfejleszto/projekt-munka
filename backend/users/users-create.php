<?php

require_once "../shared/database_connection.php";
require_once "../shared/authorization.php";

$name = $_POST["name"]; // sent in POST body
$email = $_POST["email"]; // sent in POST body
$user_level = $_POST["user_level"]; // sent in POST body

$sql = "insert into users (name, email, user_level) values (?, ?, ?);";

$stmt = $conn->prepare($sql);

$stmt->bind_param("sss", $name, $email, $user_level);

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
