<?php

require_once "../shared/database_connection.php";
require_once "../shared/authorization.php";

$name = $_POST["name"]; // sent in POST body
$price = $_POST["price"];
$short_description = $_POST["short_description"];
$long_description = $_POST["long_description"];
$picpath = $_POST["picpath"];

$sql = "insert into products (name, price, short_description, long_description, picpath) values (?, ?, ?, ?, ?);";

$stmt = $conn->prepare($sql);

$stmt->bind_param("sisss", $name, $price, $short_description, $long_description, $picpath);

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
