<?php

require_once "../shared/database_connection.php";
require_once "../shared/admin_authorization.php";

$id = $_GET["id"]; // sent in URL (query param)

$userid = $_POST["userid"] ?? 0;
$productid = $_POST["productid"] ?? 0;
$topic = $_POST["topic"] ?? "";

$sql = "update contacts set user_id = ?, product_id = ?, topic = ? where id = ?;";

$stmt = $conn->prepare($sql);

$stmt->bind_param("iisi", $userid, $productid, $topic, $id);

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
