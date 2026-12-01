<?php

require_once "../shared/database_connection.php";
require_once "../shared/admin_authorization.php";

$name = $_POST["name"]; // sent in POST body
$short_description = $_POST["short_description"];
$long_description = $_POST["long_description"];
$cooling_capacity = $_POST["cooling_capacity"];
$net_price = $_POST["net_price"];
$picpath = $_POST["picpath"];

$sql = "insert into products (name, short_description, long_description, cooling_capacity, net_price, picpath) values (?, ?, ?, ?, ?, ?);";

$stmt = $conn->prepare($sql);

$stmt->bind_param("sssiis", $name, $short_description, $long_description, $cooling_capacity, $net_price, $picpath);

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
