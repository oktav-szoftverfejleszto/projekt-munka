<?php

require_once "../shared/database_connection.php";
require_once "../shared/admin_authorization.php";

$conn->set_charset("utf8");

$user_id = (int)($_POST["user_id"] ?? 0);
$product_id = (int)($_POST["product_id"] ?? 0);
$processed = (int)($_POST["processed"] ?? 0);

$sql = "SELECT orders.*,users.name AS user_name, users.email AS email, products.name AS product_name, handler.name AS processed_by_name
        FROM orders
        LEFT JOIN users ON orders.user_id = users.id
        LEFT JOIN products ON orders.product_id = products.id
        LEFT JOIN users AS handler ON orders.processed_by = handler.id
        where (? = 0 OR user_id = ?) and (? = 0 OR product_id = ?) and (? = 0 OR processed = ?) order by id asc";

$stmt = $conn->prepare($sql);


$stmt->bind_param("iiiiii", $user_id, $user_id, $product_id, $product_id, $processed, $processed);

$stmt->execute();
$result = $stmt->get_result();

$orders = [];
while ($row = $result->fetch_assoc()) {
    $orders[] = $row;
}

$stmt->close();
$conn->close();

header('Content-Type: application/json');
echo json_encode($orders);