<?php

require_once "../shared/database_connection.php";

$conn->set_charset("utf8");

$user_id = (int)($_POST["user_id"] ?? 0);
$product_id = (int)($_POST["product_id"] ?? 0);
$topic = $_POST["topic"] ?? "";

$sql = "SELECT contacts.*,users.name AS user_name, users.email AS email, products.name AS product_name
        FROM contacts
        LEFT JOIN users ON contacts.user_id = users.id
        LEFT JOIN products ON contacts.product_id = products.id
        WHERE
            (? = 0 OR contacts.user_id = ?)
            AND (? = 0 OR contacts.product_id = ?)
            AND contacts.topic LIKE ?
        ORDER BY contacts.id ASC";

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
