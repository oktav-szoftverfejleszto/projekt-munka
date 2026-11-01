<?php

require_once "../shared/database_connection.php";
// require_once "../shared/auth_guard.php";

// requireLogin();


$id = $_GET["id"]; // sent in URL (query param)
$name = $_POST["name"]; // sent in POST body
$description = $_POST["description"]; // sent in POST body
$picpath = $_POST["picpath"]; // sent in POST body

$sql = "update products set name = ?, description = ?, picpath = ? where id = ?;";

$stmt = $conn->prepare($sql);

$stmt->bind_param("sssi", $name, $description, $picpath, $id);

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
