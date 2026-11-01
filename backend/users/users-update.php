<?php

require_once "../shared/database_connection.php";
// require_once "../shared/auth_guard.php";

// requireLogin();


$id = $_GET["id"]; // sent in URL (query param)
$email = $_POST["email"]; // sent in POST body
$user_level = $_POST["user_level"]; // sent in POST body

$sql = "update users set email = ?, user_level = ? where id = ?;";

$stmt = $conn->prepare($sql);

$stmt->bind_param("sii", $email, $user_level, $id);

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
