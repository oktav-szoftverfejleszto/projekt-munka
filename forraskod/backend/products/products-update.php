<?php

require_once "../shared/database_connection.php";
require_once "../shared/admin_authorization.php";

$id = $_GET["id"]; // sent in URL (query param)
$name = $_POST["name"]; // sent in POST body
$short_description = $_POST["short_description"]; // sent in POST body
$long_description = $_POST["long_description"]; // sent in POST body
$cooling_capacity = $_POST["cooling_capacity"]; // sent in POST body
$net_price = $_POST["net_price"]; // sent in POST body
$picpath = $_POST["picpath"]; // sent in POST body

$sql = "update products set name = ?, short_description = ?, long_description = ?, cooling_capacity = ?, net_price = ?, picpath = ? where id = ?;";

$stmt = $conn->prepare($sql);

$stmt->bind_param("sssiisi", $name, $short_description, $long_description, $cooling_capacity, $net_price, $picpath, $id);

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
