<?php

require_once "../shared/database_connection.php";
require_once "../shared/admin_authorization.php";

$id = $_GET["id"];
$sql = "select * from contacts where id = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $id);

$stmt->execute();
$result = $stmt->get_result();
$contact = $result->fetch_assoc();
echo json_encode($contact);