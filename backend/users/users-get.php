<?php

require_once "../shared/database_connection.php";
require_once "../shared/admin_authorization.php";

$conn->set_charset("utf8");

$email = $_POST['email'] ?? '';  // ha a POST tömbben nincs email mező akkor legyen üres string a $email változó értéke
$name = $_POST['name'] ?? '';
$user_level = $_POST['user_level'] ?? 0;


$sql = "select id, name, email, user_level from users where email like ? and name like ? and (? = 0 OR user_level = ?) and deleted_at is null order by id asc";

$stmt = $conn->prepare($sql);
$email = "%" . $email . "%"; //benne van
$name = "%" . $name . "%"; //benne van
//$email = $email . "%"; // így kezdődik
//$email = "%" . $email; // így végződik

$user_level = $user_level + 0; // Ensure it's a number
$stmt->bind_param("ssii", $email, $name, $user_level, $user_level);

$stmt->execute();
$result = $stmt->get_result();

$users = [];
while ($row = $result->fetch_assoc()) {
    $users[] = $row;
}

$stmt->close();
$conn->close();

header('Content-Type: application/json');
echo json_encode($users);
