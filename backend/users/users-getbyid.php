<?php

require_once "../shared/database_connection.php";
require_once "../shared/admin_authorization.php";

$id = $_GET["id"];
$sql = "select * from users where id = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $id);

$stmt->execute();
$result = $stmt->get_result();
$user = $result->fetch_assoc();
echo json_encode($user);