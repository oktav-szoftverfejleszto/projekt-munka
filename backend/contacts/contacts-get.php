<?php

require_once "../shared/database_connection.php";

$conn->set_charset("utf8");

$user_id = (int)($_POST["user_id"] ?? 0);
$product_id = (int)($_POST["product_id"] ?? 0);
$topic = $_POST["topic"] ?? "";

$sql = "select * from contacts where (? = 0 OR user_id = ?) and (? = 0 OR product_id = ?) and topic like ? order by id asc";

$stmt = $conn->prepare($sql);
$topic = "%" . $topic . "%"; //benne van


$stmt->bind_param("iiiis", $user_id, $user_id, $product_id, $product_id, $topic);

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
