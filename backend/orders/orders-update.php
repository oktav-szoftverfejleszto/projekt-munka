<?php

require_once "../shared/database_connection.php";
require_once "../shared/admin_authorization.php";

header("Content-Type: application/json");

$id = (int)($_GET["id"] ?? 0);
$user_id = (int)($_SESSION["user"]["id"] ?? 0);

if ($id <= 0 || $user_id <= 0) {
    echo json_encode([
        "success" => false,
        "error" => "Invalid order ID or user not logged in."
    ]);
    exit;
}

$sql = "UPDATE orders SET processed_at = NOW(), processed_by = ?, processed = 1 WHERE id = ? AND processed = 0";

$stmt = $conn->prepare($sql);
$stmt->bind_param("ii", $user_id, $id);


if ($stmt->execute()) {
    $affected_rows = $stmt->affected_rows;

    if ($affected_rows == 0) {
        echo json_encode([
            "success" => false,
            "error" => "Order is already processed"
        ]);
    } else {
        echo json_encode([
            "success" => true,
            "affected" => $stmt->affected_rows
        ]);
    }
} else {
    echo json_encode([
        "success" => false,
        "error" => $stmt->error
    ]);
}

$stmt->close();
