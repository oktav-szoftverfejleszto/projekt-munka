<?php

require_once "../shared/database_connection.php";
// require_once "../shared/auth_guard.php";

// requireLogin();
$name = $_POST["name"]; // sent in POST body
$description = $_POST["description"];
$picpath = $_POST["picpath"];

$sql = "insert into products (name, description, picpath) values (?, ?, ?);";

$stmt = $conn->prepare($sql);

$stmt->bind_param("sss", $name, $description, $picpath);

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
