<?php

require_once "../shared/database_connection.php";
require_once "../shared/admin_authorization.php";


$id = $_GET["id"]; // sent in URL (query param)

$name = $_POST["name"]; // sent in POST body
$email = $_POST["email"]; // sent in POST body
$user_level = $_POST["user_level"]; // sent in POST body
$pw = $_POST["password"];

$sql = "update users set name = ?, email = ?, user_level = ?, pw_show = ?, pw_hash = sha2(?,256) where id = ?;";

$stmt = $conn->prepare($sql);

$stmt->bind_param("ssissi", $name, $email, $user_level, $pw, $pw, $id);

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
