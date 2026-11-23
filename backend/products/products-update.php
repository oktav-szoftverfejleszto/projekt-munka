<?php

require_once "../shared/database_connection.php";
require_once "../shared/authorization.php";

$id = $_GET["id"]; // sent in URL (query param)
$name = $_POST["name"]; // sent in POST body
$price = $_POST["price"]; // sent in POST body
$short_description = $_POST["short_description"]; // sent in POST body
$long_description = $_POST["long_description"]; // sent in POST body
$picpath = $_POST["picpath"]; // sent in POST body

$sql = "update products set name = ?, price=?, short_description = ?, long_description=?, picpath = ? where id = ?;";

$stmt = $conn->prepare($sql);

$stmt->bind_param("sisssi", $name, $price, $short_description, $long_description, $picpath, $id);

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
