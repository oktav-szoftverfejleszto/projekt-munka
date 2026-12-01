<?php

require_once "../shared/database_connection.php";
require_once "../shared/user_authorization.php";

$user_id = $_POST["user_id"] ?? 0;
$product_id = $_POST["product_id"] ?? 0;
$quantity = $_POST["quantity"] ?? 0;
$total_price = $_POST["total_price"] ?? 0;


$sql = "insert into orders (user_id, product_id, quantity, total_price, date) values (?, ?, ?, ?, NOW());";

$stmt = $conn->prepare($sql);

$stmt->bind_param("iiii", $user_id, $product_id, $quantity, $total_price);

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
