<?php

require_once "../shared/database_connection.php";
require_once "../shared/authorization.php";

$conn->set_charset("utf8");

$user_id = (int)($_POST["user_id"] ?? 0);
$product_id = (int)($_POST["product_id"] ?? 0);
$processed = (int)($_POST["processed"] ?? 0);

$sql = "select * from orders where (? = 0 OR user_id = ?) and (? = 0 OR product_id = ?) and (? = 0 OR processed = ?) order by id asc";

$stmt = $conn->prepare($sql);


$stmt->bind_param("iiiiii", $user_id, $user_id, $product_id, $product_id, $processed, $processed);

$stmt->execute();
$result = $stmt->get_result();

$contacts = [];
while ($row = $result->fetch_assoc()) {
    $contacts[] = $row;
}

$stmt->close();
$conn->close();

header('Content-Type: application/json');
echo json_encode($contacts);
