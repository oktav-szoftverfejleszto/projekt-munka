<?php

require_once "../shared/database_connection.php";

$userId = $_SESSION["user"]["id"] ?? null;

$name = trim($_POST["name"] ?? "");
$email = trim($_POST["email"] ?? "");
$topic = $_POST["topic"] ?? "";
$productId = !empty($_POST["product"]) ? (int) $_POST["product"] : null;
$message = $_POST["message"] ?? "";

// Validate required fields
if ($name === "" || $email === "" || $message === "") {
    http_response_code(400);
    exit("Please fill in all required fields.");
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    exit("Invalid email address.");
}

$sql = "INSERT INTO contacts (user_id, user_name, user_email, topic, product_id, message) VALUES (?, ?, ?, ?, ?, ?)";

$stmt = $conn->prepare($sql);

$stmt->bind_param("isssis", $userId, $name, $email, $topic, $productId, $message);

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
