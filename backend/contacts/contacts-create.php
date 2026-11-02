<?php

require_once "../shared/database_connection.php";

session_start();

if (!isset($_SESSION["user"])) {
    http_response_code(401);
    exit();
}

$userId = $_SESSION["user"]["id"];

$topic = $_POST["topic"] ?? "";
$productId = $_POST["product"] ?? "";
$message = $_POST["message"] ?? "";

$sql = "insert into contacts (user_id, topic, product_id, message) values (?, ?, ?, ?);";

$stmt = $conn->prepare($sql);

$stmt->bind_param("isis", $userId, $topic, $productId, $message);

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