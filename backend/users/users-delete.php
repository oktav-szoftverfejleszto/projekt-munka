<?php

require_once "../shared/database_connection.php";
// require_once "../shared/auth_guard.php";

// requireLogin();


$id = $_GET["id"];
$sql = "update users set deleted_at = NOW() where id = ?;";
$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $id);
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
